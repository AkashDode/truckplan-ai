package com.truckplan.customer.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
public class CustomerRequest {

    private String customerName;

    private String contactPerson;

    private String email;

    private String phone;

    private String address;
}