package com.truckplan.shipment.dto;

import com.truckplan.shipment.entity.Shipment;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record PublicTrackingResponse(
        String trackingNumber,
        String shipmentNumber,
        String orderNumber,
        String status,
        String origin,
        String destination,
        String commodity,
        BigDecimal weight,
        LocalDateTime estimatedDeliveryDate,
        LocalDateTime lastUpdated,
        List<TrackingEventResponse> trackingEvents
) {
    public static PublicTrackingResponse from(
            Shipment shipment,
            List<TrackingEventResponse> events
    ) {

        var order = shipment.getOrder();

        return new PublicTrackingResponse(
                shipment.getTrackingNumber(),
                "SHP-" + shipment.getId(),
                order != null ? order.getOrderNumber() : null,
                shipment.getCurrentStatus(),
                order != null ? order.getOriginAddress() : null,
                order != null ? order.getDestinationAddress() : null,
                order != null ? order.getCommodity() : null,
                order != null ? order.getFreightWeight() : null,
                shipment.getEstimatedDelivery(),
                shipment.getCreatedAt(),
                events
        );
    }
}