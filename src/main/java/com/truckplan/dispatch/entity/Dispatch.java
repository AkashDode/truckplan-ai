
package com.truckplan.dispatch.entity;

import com.truckplan.company.entity.Company;
import com.truckplan.order.entity.Order;
import com.truckplan.truck.entity.Truck;
import com.truckplan.trailer.entity.Trailer;
import com.truckplan.driver.entity.Driver;

import jakarta.persistence.*;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "dispatches")
@Getter
@Setter
@NoArgsConstructor
public class Dispatch {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "truck_id")
    private Truck truck;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "trailer_id")
    private Trailer trailer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "driver_id")
    private Driver driver;

    @Column(name = "dispatch_date")
    private LocalDate dispatchDate;

    @Column(name = "status", length = 50)
    private String status;

    @Column(name = "freight_rate", precision = 12, scale = 2)
    private BigDecimal freightRate;

    @Column(name = "planned_mileage", precision = 12, scale = 2)
    private BigDecimal plannedMileage;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;
}
