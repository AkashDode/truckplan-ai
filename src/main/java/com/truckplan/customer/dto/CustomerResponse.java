package com.truckplan.customer.dto;

import com.truckplan.customer.entity.Customer;

public record CustomerResponse(
        Long id,
        String customerName,
        String contactPerson,
        String email,
        String phone,
        String address
) {

    public static CustomerResponse from(Customer customer) {

        return new CustomerResponse(
                customer.getId(),
                customer.getCustomerName(),
                customer.getContactPerson(),
                customer.getEmail(),
                customer.getPhone(),
                customer.getAddress()
        );
    }
}