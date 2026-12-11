package com.truckplan.order.controller;

import com.truckplan.order.dto.OrderRequest;
import com.truckplan.order.dto.OrderResponse;
import com.truckplan.order.dto.OrderStatusRequest;
import com.truckplan.order.service.OrderService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @GetMapping
    public ResponseEntity<List<OrderResponse>> getAllOrders(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                orderService.getAllOrders(authentication.getName())
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrderResponse> getOrderById(
            @PathVariable Long id,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                orderService.getOrderById(id, authentication.getName())
        );
    }

    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(
            @RequestBody OrderRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                orderService.createOrder(request, authentication.getName())
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<OrderResponse> updateOrder(
            @PathVariable Long id,
            @RequestBody OrderRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                orderService.updateOrder(id, request, authentication.getName())
        );
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<OrderResponse> updateOrderStatus(
            @PathVariable Long id,
            @RequestBody OrderStatusRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                orderService.updateOrderStatus(
                        id,
                        request.getStatus(),
                        authentication.getName()
                )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrder(
            @PathVariable Long id,
            Authentication authentication
    ) {
        orderService.deleteOrder(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}