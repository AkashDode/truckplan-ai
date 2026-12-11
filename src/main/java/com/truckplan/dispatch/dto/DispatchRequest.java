
package com.truckplan.dispatch.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
public class DispatchRequest {

    private Long orderId;

    private Long truckId;

    private Long trailerId;

    private Long driverId;

    private LocalDate dispatchDate;

    private BigDecimal freightRate;

    private BigDecimal plannedMileage;
}
