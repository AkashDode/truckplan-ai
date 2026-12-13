
package com.truckplan.settings.dto;

import com.truckplan.company.entity.CompanyStatus;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CompanyResponse {
    private Long companyId;
    private String companyName;
    private String contactEmail;
    private String contactPhone;
    private CompanyStatus status;
}
