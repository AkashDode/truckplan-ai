
package com.truckplan.dispatch.service;

import com.truckplan.company.entity.Company;
import com.truckplan.dispatch.dto.DispatchRequest;
import com.truckplan.dispatch.dto.DispatchResponse;
import com.truckplan.dispatch.entity.Dispatch;
import com.truckplan.dispatch.repository.DispatchRepository;
import com.truckplan.driver.entity.Driver;
import com.truckplan.driver.repository.DriverRepository;
import com.truckplan.order.entity.Order;
import com.truckplan.order.repository.OrderRepository;
import com.truckplan.shipment.service.ShipmentService;
import com.truckplan.trailer.entity.Trailer;
import com.truckplan.trailer.repository.TrailerRepository;
import com.truckplan.truck.entity.Truck;
import com.truckplan.truck.repository.TruckRepository;
import com.truckplan.user.entity.User;
import com.truckplan.user.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;

@Service
@Transactional
public class DispatchService {

    private final DispatchRepository dispatchRepository;
    private final OrderRepository orderRepository;
    private final TruckRepository truckRepository;
    private final TrailerRepository trailerRepository;
    private final DriverRepository driverRepository;
    private final UserRepository userRepository;
    private final ShipmentService shipmentService;

    private static final List<String> ACTIVE_STATUSES = List.of(
            "PENDING",
            "ASSIGNED",
            "IN_TRANSIT"
    );

    private static final Set<String> ALLOWED_STATUSES = Set.of(
            "PENDING",
            "ASSIGNED",
            "IN_TRANSIT",
            "COMPLETED",
            "CANCELLED"
    );

    private static final Set<String> TERMINAL_STATUSES = Set.of(
            "COMPLETED",
            "CANCELLED"
    );

    public DispatchService(
            DispatchRepository dispatchRepository,
            OrderRepository orderRepository,
            TruckRepository truckRepository,
            TrailerRepository trailerRepository,
            DriverRepository driverRepository,
            UserRepository userRepository,
            ShipmentService shipmentService
    ) {
        this.dispatchRepository = dispatchRepository;
        this.orderRepository = orderRepository;
        this.truckRepository = truckRepository;
        this.trailerRepository = trailerRepository;
        this.driverRepository = driverRepository;
        this.userRepository = userRepository;
        this.shipmentService = shipmentService;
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
    public List<DispatchResponse> getAllDispatches(String username) {

        Company company = getCompany(username);

        return dispatchRepository
                .findAllByCompany_IdOrderByCreatedAtDesc(company.getId())
                .stream()
                .map(DispatchResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public DispatchResponse getDispatchById(
            Long dispatchId,
            String username
    ) {

        Company company = getCompany(username);

        return DispatchResponse.from(
                findDispatch(dispatchId, company.getId())
        );
    }

    // --------------------------------------------------
    // CREATE DISPATCH + AUTOMATIC SHIPMENT CREATION
    // --------------------------------------------------

    public DispatchResponse createDispatch(
            DispatchRequest request,
            String username
    ) {

        Company company = getCompany(username);
        validateRequest(request);

        // Lock the order first to serialize dispatch creation
        // requests for the same order.
        Order order = orderRepository
                .findByIdAndCompany_IdForUpdate(
                        request.getOrderId(),
                        company.getId()
                )
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Order not found"
                ));

        validatePendingOrder(order);

        // Prevent the same order from having multiple active dispatches.
        validateNoActiveDispatchForOrder(
                order,
                company.getId(),
                null
        );

        // Always acquire resource locks after locking the order.
        Truck truck = truckRepository
                .findByIdAndCompany_IdForUpdate(
                        request.getTruckId(),
                        company.getId()
                )
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Truck not found"
                ));

        Trailer trailer = null;

        if (request.getTrailerId() != null) {
            trailer = trailerRepository
                    .findByIdAndCompany_IdForUpdate(
                            request.getTrailerId(),
                            company.getId()
                    )
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Trailer not found"
                    ));
        }

        Driver driver = driverRepository
                .findByIdAndCompany_IdForUpdate(
                        request.getDriverId(),
                        company.getId()
                )
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Driver not found"
                ));

        validateAvailable(truck.getStatus(), "Truck");
        validateAvailable(driver.getStatus(), "Driver");

        if (trailer != null) {
            validateAvailable(trailer.getStatus(), "Trailer");
            validateTrailerCapacity(order, trailer);
        }

        validateNoActiveAssignment(truck, trailer, driver, null);

        Dispatch dispatch = new Dispatch();

        dispatch.setCompany(company);
        dispatch.setOrder(order);
        dispatch.setTruck(truck);
        dispatch.setTrailer(trailer);
        dispatch.setDriver(driver);
        dispatch.setDispatchDate(request.getDispatchDate());
        dispatch.setFreightRate(request.getFreightRate());
        dispatch.setPlannedMileage(request.getPlannedMileage());
        dispatch.setStatus("ASSIGNED");

        reserveResources(truck, trailer, driver);

        // Save dispatch first to generate its database ID.
        Dispatch savedDispatch = dispatchRepository.saveAndFlush(dispatch);

        // Automatically create shipment and tracking number.
        shipmentService.createShipmentForDispatch(savedDispatch);

        return DispatchResponse.from(savedDispatch);
    }

    // --------------------------------------------------
    // UPDATE DISPATCH + SYNCHRONIZE SHIPMENT
    // --------------------------------------------------

    public DispatchResponse updateDispatch(
            Long dispatchId,
            DispatchRequest request,
            String username
    ) {

        Company company = getCompany(username);
        validateRequest(request);

        Dispatch dispatch = findDispatch(dispatchId, company.getId());

        if (!Set.of("PENDING", "ASSIGNED").contains(dispatch.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Only pending or assigned dispatches can be edited"
            );
        }

        // Lock the target order before checking duplicate assignments.
        Order order = orderRepository
                .findByIdAndCompany_IdForUpdate(
                        request.getOrderId(),
                        company.getId()
                )
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Order not found"
                ));

        validatePendingOrder(order);

        // Exclude this dispatch so it can retain its current order.
        validateNoActiveDispatchForOrder(
                order,
                company.getId(),
                dispatchId
        );

        Truck oldTruck = dispatch.getTruck();
        Trailer oldTrailer = dispatch.getTrailer();
        Driver oldDriver = dispatch.getDriver();

        Truck truck = truckRepository
                .findByIdAndCompany_IdForUpdate(
                        request.getTruckId(),
                        company.getId()
                )
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Truck not found"
                ));

        Trailer trailer = null;

        if (request.getTrailerId() != null) {
            trailer = trailerRepository
                    .findByIdAndCompany_IdForUpdate(
                            request.getTrailerId(),
                            company.getId()
                    )
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Trailer not found"
                    ));
        }

        Driver driver = driverRepository
                .findByIdAndCompany_IdForUpdate(
                        request.getDriverId(),
                        company.getId()
                )
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Driver not found"
                ));

        boolean sameTruck = oldTruck.getId().equals(truck.getId());

        boolean sameDriver = oldDriver.getId().equals(driver.getId());

        boolean sameTrailer = oldTrailer != null
                && trailer != null
                && oldTrailer.getId().equals(trailer.getId());

        validateResourceForUpdate(
                truck.getStatus(),
                "IN_USE",
                sameTruck,
                "Truck"
        );

        validateResourceForUpdate(
                driver.getStatus(),
                "ON_DUTY",
                sameDriver,
                "Driver"
        );

        if (trailer != null) {
            validateResourceForUpdate(
                    trailer.getStatus(),
                    "IN_USE",
                    sameTrailer,
                    "Trailer"
            );

            validateTrailerCapacity(order, trailer);
        }

        validateNoActiveAssignment(truck, trailer, driver, dispatchId);

        // Release resources that are being replaced.
        if (!sameTruck) {
            releaseTruck(oldTruck, dispatchId);
        }

        if (oldTrailer != null && !sameTrailer) {
            releaseTrailer(oldTrailer, dispatchId);
        }

        if (!sameDriver) {
            releaseDriver(oldDriver, dispatchId);
        }

        reserveResources(truck, trailer, driver);

        dispatch.setOrder(order);
        dispatch.setTruck(truck);
        dispatch.setTrailer(trailer);
        dispatch.setDriver(driver);
        dispatch.setDispatchDate(request.getDispatchDate());
        dispatch.setFreightRate(request.getFreightRate());
        dispatch.setPlannedMileage(request.getPlannedMileage());

        Dispatch savedDispatch = dispatchRepository.saveAndFlush(dispatch);

        // Keep existing shipment linked to the updated order.
        shipmentService.updateShipmentOrder(savedDispatch);

        return DispatchResponse.from(savedDispatch);
    }

    // --------------------------------------------------
    // UPDATE DISPATCH STATUS + TRACKING STATUS
    // --------------------------------------------------

    public DispatchResponse updateDispatchStatus(
            Long dispatchId,
            String status,
            String username
    ) {

        Company company = getCompany(username);

        Dispatch dispatch = findDispatch(dispatchId, company.getId());

        if (status == null || status.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Dispatch status is required"
            );
        }

        String normalizedStatus = status.trim().toUpperCase();

        if (!ALLOWED_STATUSES.contains(normalizedStatus)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid dispatch status"
            );
        }

        String currentStatus = dispatch.getStatus();

        if (TERMINAL_STATUSES.contains(currentStatus)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Completed or cancelled dispatches cannot be reopened"
            );
        }

        Truck truck = truckRepository
                .findByIdAndCompany_IdForUpdate(
                        dispatch.getTruck().getId(),
                        company.getId()
                )
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Assigned truck not found"
                ));

        Trailer trailer = null;

        if (dispatch.getTrailer() != null) {
            trailer = trailerRepository
                    .findByIdAndCompany_IdForUpdate(
                            dispatch.getTrailer().getId(),
                            company.getId()
                    )
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Assigned trailer not found"
                    ));
        }

        Driver driver = driverRepository
                .findByIdAndCompany_IdForUpdate(
                        dispatch.getDriver().getId(),
                        company.getId()
                )
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Assigned driver not found"
                ));

        if (TERMINAL_STATUSES.contains(normalizedStatus)) {

            releaseTruck(truck, dispatchId);

            if (trailer != null) {
                releaseTrailer(trailer, dispatchId);
            }

            releaseDriver(driver, dispatchId);

        } else {

            validateNoActiveAssignment(
                    truck,
                    trailer,
                    driver,
                    dispatchId
            );

            validateResourceForUpdate(
                    truck.getStatus(),
                    "IN_USE",
                    true,
                    "Truck"
            );

            validateResourceForUpdate(
                    driver.getStatus(),
                    "ON_DUTY",
                    true,
                    "Driver"
            );

            if (trailer != null) {
                validateResourceForUpdate(
                        trailer.getStatus(),
                        "IN_USE",
                        true,
                        "Trailer"
                );
            }

            reserveResources(truck, trailer, driver);
        }

        dispatch.setStatus(normalizedStatus);

        Dispatch savedDispatch = dispatchRepository.saveAndFlush(dispatch);

        // Synchronize shipment status and create tracking event.
        shipmentService.synchronizeDispatchStatus(
                savedDispatch,
                normalizedStatus
        );

        return DispatchResponse.from(savedDispatch);
    }

    // --------------------------------------------------
    // DELETE DISPATCH
    // --------------------------------------------------

    public void deleteDispatch(Long dispatchId, String username) {

        Company company = getCompany(username);

        Dispatch dispatch = findDispatch(dispatchId, company.getId());

        // Preserve shipment and tracking history.
        if (shipmentService.hasShipmentForDispatch(dispatchId)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Dispatch cannot be deleted because a shipment and tracking history exist"
            );
        }

        Truck truck = truckRepository
                .findByIdAndCompany_IdForUpdate(
                        dispatch.getTruck().getId(),
                        company.getId()
                )
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Assigned truck not found"
                ));

        Trailer trailer = null;

        if (dispatch.getTrailer() != null) {
            trailer = trailerRepository
                    .findByIdAndCompany_IdForUpdate(
                            dispatch.getTrailer().getId(),
                            company.getId()
                    )
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Assigned trailer not found"
                    ));
        }

        Driver driver = driverRepository
                .findByIdAndCompany_IdForUpdate(
                        dispatch.getDriver().getId(),
                        company.getId()
                )
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Assigned driver not found"
                ));

        releaseTruck(truck, dispatchId);

        if (trailer != null) {
            releaseTrailer(trailer, dispatchId);
        }

        releaseDriver(driver, dispatchId);

        dispatchRepository.delete(dispatch);
    }

    // --------------------------------------------------
    // VALIDATION AND RESOURCE MANAGEMENT
    // --------------------------------------------------

    private void validatePendingOrder(Order order) {

        if (order.getStatus() == null
                || !"PENDING".equalsIgnoreCase(order.getStatus())) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Only pending orders can be dispatched"
            );
        }
    }

    private void validateNoActiveDispatchForOrder(
            Order order,
            Long companyId,
            Long excludedDispatchId
    ) {

        List<Dispatch> activeDispatches;

        if (excludedDispatchId == null) {

            activeDispatches = dispatchRepository
                    .findActiveByCompanyAndOrderForUpdate(
                            companyId,
                            order.getId(),
                            ACTIVE_STATUSES
                    );

        } else {

            activeDispatches = dispatchRepository
                    .findOtherActiveByCompanyAndOrderForUpdate(
                            companyId,
                            order.getId(),
                            ACTIVE_STATUSES,
                            excludedDispatchId
                    );
        }

        if (!activeDispatches.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This order already has an active dispatch"
            );
        }
    }

    private void validateTrailerCapacity(Order order, Trailer trailer) {

        BigDecimal freightWeight = order.getFreightWeight();
        BigDecimal trailerCapacity = trailer.getCapacity();

        if (freightWeight == null
                || freightWeight.compareTo(BigDecimal.ZERO) <= 0) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Order freight weight must be greater than zero"
            );
        }

        if (trailerCapacity == null
                || trailerCapacity.compareTo(BigDecimal.ZERO) <= 0) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Trailer capacity is missing or invalid"
            );
        }

        if (trailerCapacity.compareTo(freightWeight) < 0) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Trailer capacity (" + trailerCapacity
                            + " lb) is insufficient for order weight ("
                            + freightWeight + " lb)"
            );
        }
    }

    private void validateNoActiveAssignment(
            Truck truck,
            Trailer trailer,
            Driver driver,
            Long excludedDispatchId
    ) {

        boolean truckAssigned = excludedDispatchId == null
                ? dispatchRepository.existsByTruck_IdAndStatusIn(
                        truck.getId(),
                        ACTIVE_STATUSES
                )
                : dispatchRepository.existsByTruck_IdAndStatusInAndIdNot(
                        truck.getId(),
                        ACTIVE_STATUSES,
                        excludedDispatchId
                );

        if (truckAssigned) {
            throw resourceConflict("Truck");
        }

        boolean driverAssigned = excludedDispatchId == null
                ? dispatchRepository.existsByDriver_IdAndStatusIn(
                        driver.getId(),
                        ACTIVE_STATUSES
                )
                : dispatchRepository.existsByDriver_IdAndStatusInAndIdNot(
                        driver.getId(),
                        ACTIVE_STATUSES,
                        excludedDispatchId
                );

        if (driverAssigned) {
            throw resourceConflict("Driver");
        }

        if (trailer != null) {

            boolean trailerAssigned = excludedDispatchId == null
                    ? dispatchRepository.existsByTrailer_IdAndStatusIn(
                            trailer.getId(),
                            ACTIVE_STATUSES
                    )
                    : dispatchRepository.existsByTrailer_IdAndStatusInAndIdNot(
                            trailer.getId(),
                            ACTIVE_STATUSES,
                            excludedDispatchId
                    );

            if (trailerAssigned) {
                throw resourceConflict("Trailer");
            }
        }
    }

    private void validateResourceForUpdate(
            String currentStatus,
            String reservedStatus,
            boolean alreadyAssignedToThisDispatch,
            String resourceName
    ) {

        if (alreadyAssignedToThisDispatch) {

            if (!"AVAILABLE".equalsIgnoreCase(currentStatus)
                    && !reservedStatus.equalsIgnoreCase(currentStatus)) {

                throw resourceConflict(
                        resourceName + " status has changed independently"
                );
            }

        } else {

            validateAvailable(currentStatus, resourceName);
        }
    }

    private void reserveResources(
            Truck truck,
            Trailer trailer,
            Driver driver
    ) {

        truck.setStatus("IN_USE");
        driver.setStatus("ON_DUTY");

        if (trailer != null) {
            trailer.setStatus("IN_USE");
        }
    }

    private void releaseTruck(Truck truck, Long dispatchId) {

        boolean usedElsewhere =
                dispatchRepository.existsByTruck_IdAndStatusInAndIdNot(
                        truck.getId(),
                        ACTIVE_STATUSES,
                        dispatchId
                );

        if (!usedElsewhere
                && ("IN_USE".equalsIgnoreCase(truck.getStatus())
                || "AVAILABLE".equalsIgnoreCase(truck.getStatus()))) {

            truck.setStatus("AVAILABLE");
        }
    }

    private void releaseTrailer(Trailer trailer, Long dispatchId) {

        boolean usedElsewhere =
                dispatchRepository.existsByTrailer_IdAndStatusInAndIdNot(
                        trailer.getId(),
                        ACTIVE_STATUSES,
                        dispatchId
                );

        if (!usedElsewhere
                && ("IN_USE".equalsIgnoreCase(trailer.getStatus())
                || "AVAILABLE".equalsIgnoreCase(trailer.getStatus()))) {

            trailer.setStatus("AVAILABLE");
        }
    }

    private void releaseDriver(Driver driver, Long dispatchId) {

        boolean usedElsewhere =
                dispatchRepository.existsByDriver_IdAndStatusInAndIdNot(
                        driver.getId(),
                        ACTIVE_STATUSES,
                        dispatchId
                );

        if (!usedElsewhere
                && ("ON_DUTY".equalsIgnoreCase(driver.getStatus())
                || "AVAILABLE".equalsIgnoreCase(driver.getStatus()))) {

            driver.setStatus("AVAILABLE");
        }
    }

    private void validateAvailable(String status, String resourceName) {

        if (status == null || !"AVAILABLE".equalsIgnoreCase(status)) {

            throw resourceConflict(
                    resourceName + " is not available for dispatch"
            );
        }
    }

    private ResponseStatusException resourceConflict(String resourceName) {

        return new ResponseStatusException(
                HttpStatus.CONFLICT,
                resourceName + " is already assigned or unavailable"
        );
    }

    private Dispatch findDispatch(Long dispatchId, Long companyId) {

        return dispatchRepository
                .findByIdAndCompany_Id(dispatchId, companyId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Dispatch not found"
                ));
    }

    private void validateRequest(DispatchRequest request) {

        if (request == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Dispatch request is required"
            );
        }

        if (request.getOrderId() == null
                || request.getTruckId() == null
                || request.getDriverId() == null
                || request.getDispatchDate() == null) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Order, truck, driver and dispatch date are required"
            );
        }

        if (request.getFreightRate() == null
                || request.getFreightRate().compareTo(BigDecimal.ZERO) < 0) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Freight rate must be zero or greater"
            );
        }

        if (request.getPlannedMileage() != null
                && request.getPlannedMileage().compareTo(BigDecimal.ZERO) < 0) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Planned mileage cannot be negative"
            );
        }
    }
}
