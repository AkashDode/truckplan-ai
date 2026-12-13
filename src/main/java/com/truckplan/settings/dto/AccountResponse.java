
package com.truckplan.settings.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AccountResponse {
    private Long userId;
    private String username;
    private String email;
    private String firstName;
    private String lastName;
    private Long companyId;
    private String companyName;
    private String role;
}
