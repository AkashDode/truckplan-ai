package com.truckplan.auth.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class RegisterRequest {

    @NotBlank
    private String companyName;

    @NotBlank
    private String username;

    @Email
    private String email;

    @Size(min = 8)
    private String password;

    private String firstName;

    private String lastName;
}