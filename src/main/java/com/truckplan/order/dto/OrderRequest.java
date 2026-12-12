
package com.truckplan.order.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
public class OrderRequest {

    private Long customerId;

    private String commodity;

    private BigDecimal freightWeight;

    private Integer quantity;

    private BigDecimal freightRate;

    private LocalDate pickupDate;

    private LocalDate deliveryDate;

    private String originAddress;

    private String destinationAddress;

    private String specialInstructions;
}
