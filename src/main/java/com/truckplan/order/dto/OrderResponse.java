
package com.truckplan.order.dto;

import com.truckplan.order.entity.Order;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record OrderResponse(
        Long id,
        String orderNumber,
        Long customerId,
        String customerName,
        String status,
        String commodity,
        BigDecimal freightWeight,
        Integer quantity,
        BigDecimal freightRate,
        LocalDate pickupDate,
        LocalDate deliveryDate,
        String originAddress,
        String destinationAddress,
        String specialInstructions,
        LocalDateTime createdAt
) {

    public static OrderResponse from(Order order) {

        return new OrderResponse(
                order.getId(),
                order.getOrderNumber(),
                order.getCustomer().getId(),
                order.getCustomer().getCustomerName(),
                order.getStatus(),
                order.getCommodity(),
                order.getFreightWeight(),
                order.getQuantity(),
                order.getFreightRate(),
                order.getPickupDate(),
                order.getDeliveryDate(),
                order.getOriginAddress(),
                order.getDestinationAddress(),
                order.getSpecialInstructions(),
                order.getCreatedAt()
        );
    }
}
