
package com.truckplan.driver.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
public class DriverRequest {

    private String firstName;

    private String lastName;

    private String phone;

    private String email;

    private String licenseNumber;

    private String licenseState;

    private LocalDate licenseExpiry;

    private String status;
}
