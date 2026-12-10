
package com.truckplan.driver.dto;

import com.truckplan.driver.entity.Driver;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class DriverResponse {

    private Long id;

    private String firstName;

    private String lastName;

    private String phone;

    private String email;

    private String licenseNumber;

    private String licenseState;

    private LocalDate licenseExpiry;

    private String status;

    private LocalDateTime createdAt;

    public static DriverResponse from(Driver driver) {

        DriverResponse response = new DriverResponse();

        response.setId(driver.getId());
        response.setFirstName(driver.getFirstName());
        response.setLastName(driver.getLastName());
        response.setPhone(driver.getPhone());
        response.setEmail(driver.getEmail());
        response.setLicenseNumber(driver.getLicenseNumber());
        response.setLicenseState(driver.getLicenseState());
        response.setLicenseExpiry(driver.getLicenseExpiry());
        response.setStatus(driver.getStatus());
        response.setCreatedAt(driver.getCreatedAt());

        return response;
    }
}
