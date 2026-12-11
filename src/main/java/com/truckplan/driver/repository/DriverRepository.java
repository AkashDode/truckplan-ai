package com.truckplan.driver.repository;

import com.truckplan.driver.entity.Driver;

import jakarta.persistence.LockModeType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DriverRepository extends JpaRepository<Driver, Long> {

    List<Driver> findAllByCompany_IdOrderByIdDesc(Long companyId);

    Optional<Driver> findByIdAndCompany_Id(
            Long driverId,
            Long companyId
    );

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
        SELECT d FROM Driver d
        WHERE d.id = :driverId
        AND d.company.id = :companyId
    """)
    Optional<Driver> findByIdAndCompany_IdForUpdate(
            @Param("driverId") Long driverId,
            @Param("companyId") Long companyId
    );

    boolean existsByCompany_IdAndLicenseNumber(
            Long companyId,
            String licenseNumber
    );

    boolean existsByCompany_IdAndLicenseNumberAndIdNot(
            Long companyId,
            String licenseNumber,
            Long driverId
    );
}
