package com.truckplan.truck.dto;

import com.truckplan.truck.entity.Truck;

import java.time.LocalDateTime;

public record TruckResponse(
        Long id,
        String truckNumber,
        String vin,
        String make,
        String model,
        Integer manufacturingYear,
        String licensePlate,
        Long currentMileage,
        String status,
        LocalDateTime createdAt
) {
    public static TruckResponse from(Truck truck) {
        return new TruckResponse(
                truck.getId(),
                truck.getTruckNumber(),
                truck.getVin(),
                truck.getMake(),
                truck.getModel(),
                truck.getManufacturingYear(),
                truck.getLicensePlate(),
                truck.getCurrentMileage(),
                truck.getStatus(),
                truck.getCreatedAt()
        );
    }
}