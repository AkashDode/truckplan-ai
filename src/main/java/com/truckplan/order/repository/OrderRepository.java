
package com.truckplan.order.repository;

import com.truckplan.order.entity.Order;

import jakarta.persistence.LockModeType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findAllByCompany_IdOrderByCreatedAtDesc(Long companyId);

    Optional<Order> findByIdAndCompany_Id(
            Long orderId,
            Long companyId
    );

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
            SELECT o
            FROM Order o
            WHERE o.id = :orderId
              AND o.company.id = :companyId
            """)
    Optional<Order> findByIdAndCompany_IdForUpdate(
            @Param("orderId") Long orderId,
            @Param("companyId") Long companyId
    );

    boolean existsByOrderNumber(String orderNumber);
}
    