package com.truckplan.truck.repository;

import com.truckplan.truck.entity.Truck;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TruckRepository extends JpaRepository<Truck, Long> {

    List<Truck> findAllByCompany_IdOrderByIdDesc(Long companyId);

    Optional<Truck> findByIdAndCompany_Id(Long truckId, Long companyId);

    boolean existsByCompany_IdAndTruckNumber(
            Long companyId,
            String truckNumber
    );

    boolean existsByCompany_IdAndTruckNumberAndIdNot(
            Long companyId,
            String truckNumber,
            Long truckId
    );
}