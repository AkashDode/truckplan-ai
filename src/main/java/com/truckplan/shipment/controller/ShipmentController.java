
package com.truckplan.shipment.controller;

import com.truckplan.shipment.dto.ShipmentResponse;
import com.truckplan.shipment.dto.TrackingEventRequest;
import com.truckplan.shipment.dto.TrackingEventResponse;
import com.truckplan.shipment.dto.PublicTrackingResponse;
import com.truckplan.shipment.service.ShipmentService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ShipmentController {

    private final ShipmentService shipmentService;

    public ShipmentController(ShipmentService shipmentService) {
        this.shipmentService = shipmentService;
    }

    // Company-scoped shipment list
    @GetMapping("/shipments")
    public ResponseEntity<List<ShipmentResponse>> getAllShipments(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                shipmentService.getAllShipments(authentication.getName())
        );
    }

    // Company-scoped shipment details
    @GetMapping("/shipments/{id}")
    public ResponseEntity<ShipmentResponse> getShipmentById(
            @PathVariable Long id,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                shipmentService.getShipmentById(
                        id,
                        authentication.getName()
                )
        );
    }

    // Company-scoped tracking event list
    @GetMapping("/shipments/{id}/tracking-events")
    public ResponseEntity<List<TrackingEventResponse>> getTrackingEvents(
            @PathVariable Long id,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                shipmentService.getTrackingEvents(
                        id,
                        authentication.getName()
                )
        );
    }

    // Add a tracking event
    @PostMapping("/shipments/{id}/tracking-events")
    public ResponseEntity<TrackingEventResponse> addTrackingEvent(
            @PathVariable Long id,
            @RequestBody TrackingEventRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                shipmentService.addTrackingEvent(
                        id,
                        request,
                        authentication.getName()
                )
        );
    }

    // Public tracking lookup — no login required
    @GetMapping("/tracking/{trackingNumber}")
    public ResponseEntity<PublicTrackingResponse> trackShipment(
            @PathVariable String trackingNumber
    ) {
        return ResponseEntity.ok(
                shipmentService.trackShipment(trackingNumber)
        );
    }
}
