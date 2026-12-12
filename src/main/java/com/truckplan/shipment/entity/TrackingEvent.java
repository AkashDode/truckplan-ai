package com.truckplan.shipment.entity;

import jakarta.persistence.*;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "tracking_events")
@Getter
@Setter
@NoArgsConstructor
public class TrackingEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "shipment_id", nullable = false)
    private Shipment shipment;

    @Column(name = "event_type", length = 100)
    private String eventType;

    @Column(name = "location", length = 255)
    private String location;

    @Column(name = "event_time")
    private LocalDateTime eventTime;

    @Column(name = "remarks", columnDefinition = "TEXT")
    private String remarks;
}