package com.truckplan.shipment.repository;

import com.truckplan.shipment.entity.Shipment;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ShipmentRepository extends JpaRepository<Shipment, Long> {

    List<Shipment> findAllByCompany_IdOrderByCreatedAtDesc(Long companyId);

    Optional<Shipment> findByIdAndCompany_Id(
            Long shipmentId,
            Long companyId
    );

    Optional<Shipment> findByTrackingNumber(String trackingNumber);

    boolean existsByDispatch_Id(Long dispatchId);

    Optional<Shipment> findByDispatch_Id(Long dispatchId);
}