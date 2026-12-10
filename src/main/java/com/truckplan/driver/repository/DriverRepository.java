
package com.truckplan.driver.repository;

import com.truckplan.driver.entity.Driver;

import org.springframework.data.jpa.repository.JpaRepository;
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
