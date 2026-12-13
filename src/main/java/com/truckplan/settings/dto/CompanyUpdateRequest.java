
package com.truckplan.settings.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class CompanyUpdateRequest {

    @NotBlank(message = "Company name is required")
    @Size(max = 255)
    private String companyName;

    @Email(message = "Enter a valid contact email")
    @Size(max = 255)
    private String contactEmail;

    @Size(max = 50)
    private String contactPhone;
}
