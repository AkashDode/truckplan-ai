package com.truckplan.shipment.dto;

import com.truckplan.shipment.entity.TrackingEvent;

import java.time.LocalDateTime;

public record TrackingEventResponse(
        Long id,
        String eventType,
        String status,
        String location,
        String description,
        String remarks,
        LocalDateTime eventTime
) {
    public static TrackingEventResponse from(TrackingEvent event) {

        return new TrackingEventResponse(
                event.getId(),
                event.getEventType(),
                event.getEventType(),
                event.getLocation(),
                event.getRemarks(),
                event.getRemarks(),
                event.getEventTime()
        );
    }
}