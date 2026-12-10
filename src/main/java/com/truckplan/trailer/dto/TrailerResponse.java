
package com.truckplan.trailer.dto;

import com.truckplan.trailer.entity.Trailer;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record TrailerResponse(
        Long id,
        String trailerNumber,
        String trailerType,
        String vin,
        BigDecimal capacity,
        String status,
        LocalDateTime createdAt
) {

    public static TrailerResponse from(Trailer trailer) {
        return new TrailerResponse(
                trailer.getId(),
                trailer.getTrailerNumber(),
                trailer.getTrailerType(),
                trailer.getVin(),
                trailer.getCapacity(),
                trailer.getStatus(),
                trailer.getCreatedAt()
        );
    }
}
