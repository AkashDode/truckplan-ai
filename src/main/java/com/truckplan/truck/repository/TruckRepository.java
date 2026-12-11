package com.truckplan.truck.repository;

import com.truckplan.truck.entity.Truck;

import jakarta.persistence.LockModeType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TruckRepository extends JpaRepository<Truck, Long> {

    List<Truck> findAllByCompany_IdOrderByIdDesc(Long companyId);

    Optional<Truck> findByIdAndCompany_Id(Long truckId, Long companyId);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
        SELECT t FROM Truck t
        WHERE t.id = :truckId
        AND t.company.id = :companyId
    """)
    Optional<Truck> findByIdAndCompany_IdForUpdate(
            @Param("truckId") Long truckId,
            @Param("companyId") Long companyId
    );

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
