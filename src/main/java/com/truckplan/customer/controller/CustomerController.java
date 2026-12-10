package com.truckplan.customer.controller;

import com.truckplan.customer.dto.CustomerRequest;
import com.truckplan.customer.dto.CustomerResponse;
import com.truckplan.customer.service.CustomerService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
public class CustomerController {

    private final CustomerService customerService;

    @GetMapping
    public ResponseEntity<List<CustomerResponse>> getAllCustomers(
            Authentication authentication
    ) {

        return ResponseEntity.ok(
                customerService.getAllCustomers(
                        authentication.getName()
                )
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<CustomerResponse> getCustomerById(
            @PathVariable Long id,
            Authentication authentication
    ) {

        return ResponseEntity.ok(
                customerService.getCustomerById(
                        id,
                        authentication.getName()
                )
        );
    }

    @PostMapping
    public ResponseEntity<CustomerResponse> createCustomer(
            @RequestBody CustomerRequest request,
            Authentication authentication
    ) {

        CustomerResponse response =
                customerService.createCustomer(
                        request,
                        authentication.getName()
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<CustomerResponse> updateCustomer(
            @PathVariable Long id,
            @RequestBody CustomerRequest request,
            Authentication authentication
    ) {

        return ResponseEntity.ok(
                customerService.updateCustomer(
                        id,
                        request,
                        authentication.getName()
                )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCustomer(
            @PathVariable Long id,
            Authentication authentication
    ) {

        customerService.deleteCustomer(
                id,
                authentication.getName()
        );

        return ResponseEntity.noContent().build();
    }
}