package com.truckplan.truck.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
public class TruckRequest {

    private String truckNumber;
    private String vin;
    private String make;
    private String model;
    private Integer manufacturingYear;
    private String licensePlate;
    private Long currentMileage;
    private String status;
}