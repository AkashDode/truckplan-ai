
package com.truckplan.shipment.service;

import com.truckplan.company.entity.Company;
import com.truckplan.shipment.dto.*;
import com.truckplan.shipment.entity.Shipment;
import com.truckplan.shipment.entity.TrackingEvent;
import com.truckplan.shipment.repository.ShipmentRepository;
import com.truckplan.shipment.repository.TrackingEventRepository;
import com.truckplan.user.entity.User;
import com.truckplan.user.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Service
@Transactional
public class ShipmentService {

    private final ShipmentRepository shipmentRepository;
    private final TrackingEventRepository trackingEventRepository;
    private final UserRepository userRepository;

    public ShipmentService(
            ShipmentRepository shipmentRepository,
            TrackingEventRepository trackingEventRepository,
            UserRepository userRepository
    ) {
        this.shipmentRepository = shipmentRepository;
        this.trackingEventRepository = trackingEventRepository;
        this.userRepository = userRepository;
    }

    private Company getCompany(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                ));

        if (user.getCompany() == null) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "User is not associated with a company"
            );
        }

        return user.getCompany();
    }

    @Transactional(readOnly = true)
    public List<ShipmentResponse> getAllShipments(String username) {

        Company company = getCompany(username);

        return shipmentRepository
                .findAllByCompany_IdOrderByCreatedAtDesc(company.getId())
                .stream()
                .map(ShipmentResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public ShipmentResponse getShipmentById(
            Long shipmentId,
            String username
    ) {

        Company company = getCompany(username);

        return ShipmentResponse.from(
                findShipment(shipmentId, company.getId())
        );
    }

    @Transactional(readOnly = true)
    public List<TrackingEventResponse> getTrackingEvents(
            Long shipmentId,
            String username
    ) {

        Company company = getCompany(username);

        Shipment shipment = findShipment(shipmentId, company.getId());

        return trackingEventRepository
                .findAllByShipment_IdOrderByEventTimeDesc(shipment.getId())
                .stream()
                .map(TrackingEventResponse::from)
                .toList();
    }

    public TrackingEventResponse addTrackingEvent(
            Long shipmentId,
            TrackingEventRequest request,
            String username
    ) {

        Company company = getCompany(username);

        Shipment shipment = findShipment(shipmentId, company.getId());

        if (request == null
                || request.getEventType() == null
                || request.getEventType().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Tracking event type is required"
            );
        }

        TrackingEvent event = new TrackingEvent();

        event.setShipment(shipment);
        event.setEventType(request.getEventType().trim().toUpperCase());
        event.setLocation(clean(request.getLocation()));
        event.setRemarks(clean(request.getRemarks()));
        event.setEventTime(LocalDateTime.now());

        return TrackingEventResponse.from(
                trackingEventRepository.save(event)
        );
    }

    public void createShipmentForDispatch(
            com.truckplan.dispatch.entity.Dispatch dispatch
    ) {

        if (shipmentRepository.existsByDispatch_Id(dispatch.getId())) {
            return;
        }

        Shipment shipment = new Shipment();

        shipment.setCompany(dispatch.getCompany());
        shipment.setOrder(dispatch.getOrder());
        shipment.setDispatch(dispatch);
        shipment.setCurrentStatus("ASSIGNED");

        // Generate tracking number BEFORE inserting the shipment.
        // Dispatch ID is already generated when this method is called.
        shipment.setTrackingNumber(
                "TP-" + String.format("%08d", dispatch.getId())
        );

        if (dispatch.getOrder().getDeliveryDate() != null) {
            shipment.setEstimatedDelivery(
                    dispatch.getOrder().getDeliveryDate().atTime(LocalTime.MAX)
            );
        }

        // Tracking number is now non-null before the database INSERT.
        Shipment savedShipment = shipmentRepository.saveAndFlush(shipment);

        createSystemEvent(
                savedShipment,
                "DISPATCH_ASSIGNED",
                dispatch.getOrder().getOriginAddress(),
                "Shipment created and dispatch assigned."
        );
    }

    public void synchronizeDispatchStatus(
            com.truckplan.dispatch.entity.Dispatch dispatch,
            String newDispatchStatus
    ) {

        Shipment shipment = shipmentRepository
                .findByDispatch_Id(dispatch.getId())
                .orElse(null);

        if (shipment == null) {
            return;
        }

        String shipmentStatus = mapDispatchStatus(newDispatchStatus);

        if (shipmentStatus.equalsIgnoreCase(
                shipment.getCurrentStatus() == null
                        ? ""
                        : shipment.getCurrentStatus()
        )) {
            return;
        }

        shipment.setCurrentStatus(shipmentStatus);
        shipmentRepository.save(shipment);

        createSystemEvent(
                shipment,
                shipmentStatus,
                null,
                "Shipment status updated to " + shipmentStatus + "."
        );
    }

    public void updateShipmentOrder(
            com.truckplan.dispatch.entity.Dispatch dispatch
    ) {

        shipmentRepository.findByDispatch_Id(dispatch.getId())
                .ifPresent(shipment -> {

                    shipment.setOrder(dispatch.getOrder());

                    if (dispatch.getOrder().getDeliveryDate() != null) {
                        shipment.setEstimatedDelivery(
                                dispatch.getOrder().getDeliveryDate()
                                        .atTime(LocalTime.MAX)
                        );
                    }

                    shipmentRepository.save(shipment);
                });
    }

    public boolean hasShipmentForDispatch(Long dispatchId) {
        return shipmentRepository.existsByDispatch_Id(dispatchId);
    }

    @Transactional(readOnly = true)
    public PublicTrackingResponse trackShipment(String trackingNumber) {

        if (trackingNumber == null || trackingNumber.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Tracking number is required"
            );
        }

        Shipment shipment = shipmentRepository
                .findByTrackingNumber(trackingNumber.trim())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Shipment not found"
                ));

        List<TrackingEventResponse> events =
                trackingEventRepository
                        .findAllByShipment_IdOrderByEventTimeDesc(
                                shipment.getId()
                        )
                        .stream()
                        .map(TrackingEventResponse::from)
                        .toList();

        return PublicTrackingResponse.from(shipment, events);
    }

    private Shipment findShipment(Long shipmentId, Long companyId) {

        return shipmentRepository
                .findByIdAndCompany_Id(shipmentId, companyId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Shipment not found"
                ));
    }

    private void createSystemEvent(
            Shipment shipment,
            String eventType,
            String location,
            String remarks
    ) {

        TrackingEvent event = new TrackingEvent();

        event.setShipment(shipment);
        event.setEventType(eventType);
        event.setLocation(clean(location));
        event.setRemarks(remarks);
        event.setEventTime(LocalDateTime.now());

        trackingEventRepository.save(event);
    }

    private String mapDispatchStatus(String status) {

        return switch (status.trim().toUpperCase()) {
            case "PENDING" -> "PENDING";
            case "ASSIGNED" -> "ASSIGNED";
            case "IN_TRANSIT" -> "IN_TRANSIT";
            case "COMPLETED" -> "DELIVERED";
            case "CANCELLED" -> "CANCELLED";
            default -> throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Unsupported dispatch status"
            );
        };
    }

    private String clean(String value) {

        return value == null || value.isBlank()
                ? null
                : value.trim();
    }
}
