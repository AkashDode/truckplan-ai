package com.truckplan.dispatch.repository;

import com.truckplan.dispatch.entity.Dispatch;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DispatchRepository extends JpaRepository<Dispatch, Long> {

    List<Dispatch> findAllByCompany_IdOrderByCreatedAtDesc(Long companyId);

    Optional<Dispatch> findByIdAndCompany_Id(
            Long dispatchId,
            Long companyId
    );

    // Check whether a resource is assigned to any active dispatch.
    boolean existsByTruck_IdAndStatusIn(
            Long truckId,
            List<String> statuses
    );

    boolean existsByDriver_IdAndStatusIn(
            Long driverId,
            List<String> statuses
    );

    boolean existsByTrailer_IdAndStatusIn(
            Long trailerId,
            List<String> statuses
    );

    // Check whether another dispatch uses the resource, excluding the current dispatch.
    boolean existsByTruck_IdAndStatusInAndIdNot(
            Long truckId,
            List<String> statuses,
            Long dispatchId
    );

    boolean existsByDriver_IdAndStatusInAndIdNot(
            Long driverId,
            List<String> statuses,
            Long dispatchId
    );

    boolean existsByTrailer_IdAndStatusInAndIdNot(
            Long trailerId,
            List<String> statuses,
            Long dispatchId
    );
}
