package com.truckplan.shipment.dto;

import com.truckplan.shipment.entity.Shipment;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ShipmentResponse(
        Long id,
        String trackingNumber,
        String shipmentNumber,
        Long orderId,
        String orderNumber,
        String origin,
        String destination,
        String commodity,
        BigDecimal weight,
        String status,
        LocalDateTime shipmentDate,
        LocalDateTime estimatedDeliveryDate,
        LocalDateTime createdAt
) {
    public static ShipmentResponse from(Shipment shipment) {

        var order = shipment.getOrder();

        return new ShipmentResponse(
                shipment.getId(),
                shipment.getTrackingNumber(),
                "SHP-" + shipment.getId(),
                order != null ? order.getId() : null,
                order != null ? order.getOrderNumber() : null,
                order != null ? order.getOriginAddress() : null,
                order != null ? order.getDestinationAddress() : null,
                order != null ? order.getCommodity() : null,
                order != null ? order.getFreightWeight() : null,
                shipment.getCurrentStatus(),
                shipment.getCreatedAt(),
                shipment.getEstimatedDelivery(),
                shipment.getCreatedAt()
        );
    }
}