
package com.truckplan.dispatch.dto;

import com.truckplan.dispatch.entity.Dispatch;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record DispatchResponse(
        Long id,
        Long orderId,
        String orderNumber,
        Long truckId,
        String truckNumber,
        Long trailerId,
        String trailerNumber,
        Long driverId,
        String driverName,
        LocalDate dispatchDate,
        String status,
        BigDecimal freightRate,
        BigDecimal plannedMileage,
        LocalDateTime createdAt
) {

    public static DispatchResponse from(Dispatch dispatch) {

        return new DispatchResponse(
                dispatch.getId(),

                dispatch.getOrder().getId(),
                dispatch.getOrder().getOrderNumber(),

                dispatch.getTruck() != null
                        ? dispatch.getTruck().getId() : null,

                dispatch.getTruck() != null
                        ? dispatch.getTruck().getTruckNumber() : null,

                dispatch.getTrailer() != null
                        ? dispatch.getTrailer().getId() : null,

                dispatch.getTrailer() != null
                        ? dispatch.getTrailer().getTrailerNumber() : null,

                dispatch.getDriver() != null
                        ? dispatch.getDriver().getId() : null,

                dispatch.getDriver() != null
                        ? dispatch.getDriver().getFirstName() + " "
                          + dispatch.getDriver().getLastName()
                        : null,

                dispatch.getDispatchDate(),
                dispatch.getStatus(),
                dispatch.getFreightRate(),
                dispatch.getPlannedMileage(),
                dispatch.getCreatedAt()
        );
    }
}
