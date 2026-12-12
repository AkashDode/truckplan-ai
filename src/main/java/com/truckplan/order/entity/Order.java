
package com.truckplan.order.entity;

import com.truckplan.common.entity.BaseEntity;
import com.truckplan.company.entity.Company;
import com.truckplan.customer.entity.Customer;

import jakarta.persistence.*;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
public class Order extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @Column(name = "order_number", nullable = false, unique = true, length = 50)
    private String orderNumber;

    @Column(name = "status", nullable = false, length = 50)
    private String status;

    @Column(name = "commodity")
    private String commodity;

    @Column(name = "freight_weight", precision = 12, scale = 2)
    private BigDecimal freightWeight;

    @Column(name = "quantity")
    private Integer quantity;

    @Column(name = "freight_rate", precision = 12, scale = 2)
    private BigDecimal freightRate;

    @Column(name = "pickup_date")
    private LocalDate pickupDate;

    @Column(name = "delivery_date")
    private LocalDate deliveryDate;

    @Column(name = "origin_address", length = 1000)
    private String originAddress;

    @Column(name = "destination_address", length = 1000)
    private String destinationAddress;

    @Column(name = "special_instructions", columnDefinition = "TEXT")
    private String specialInstructions;
}
