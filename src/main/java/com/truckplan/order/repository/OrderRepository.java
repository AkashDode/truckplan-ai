package com.truckplan.order.repository;

import com.truckplan.order.entity.Order;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findAllByCompany_IdOrderByCreatedAtDesc(Long companyId);

    Optional<Order> findByIdAndCompany_Id(Long orderId, Long companyId);

    boolean existsByOrderNumber(String orderNumber);
}