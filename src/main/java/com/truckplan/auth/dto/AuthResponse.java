package com.truckplan.auth.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuthResponse {

    private String token;

    private String tokenType;

    private Long userId;

    private String username;

    private String email;

    private Long companyId;

    private String companyName;

    private String role;
}