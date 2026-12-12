package com.truckplan.shipment.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TrackingEventRequest {

    private String eventType;
    private String location;
    private String remarks;
}