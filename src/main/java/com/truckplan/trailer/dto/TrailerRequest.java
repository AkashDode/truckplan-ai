
package com.truckplan.trailer.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
public class TrailerRequest {

    private String trailerNumber;

    private String trailerType;

    private String vin;

    private BigDecimal capacity;

    private String status;
}
