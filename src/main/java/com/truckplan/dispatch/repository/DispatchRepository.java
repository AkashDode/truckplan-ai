
package com.truckplan.dispatch.repository;

import com.truckplan.dispatch.entity.Dispatch;

import jakarta.persistence.LockModeType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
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

    // Lock active dispatch rows for the specified company and order.
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
            SELECT d
            FROM Dispatch d
            WHERE d.company.id = :companyId
              AND d.order.id = :orderId
              AND d.status IN :statuses
            """)
    List<Dispatch> findActiveByCompanyAndOrderForUpdate(
            @Param("companyId") Long companyId,
            @Param("orderId") Long orderId,
            @Param("statuses") List<String> statuses
    );

    // Same check when editing, excluding the dispatch being edited.
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
            SELECT d
            FROM Dispatch d
            WHERE d.company.id = :companyId
              AND d.order.id = :orderId
              AND d.status IN :statuses
              AND d.id <> :dispatchId
            """)
    List<Dispatch> findOtherActiveByCompanyAndOrderForUpdate(
            @Param("companyId") Long companyId,
            @Param("orderId") Long orderId,
            @Param("statuses") List<String> statuses,
            @Param("dispatchId") Long dispatchId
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

    // Company-scoped active driver assignment check.
    boolean existsByDriver_IdAndCompany_IdAndStatusIn(
            Long driverId,
            Long companyId,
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
