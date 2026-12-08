
package com.truckplan.company.entity;

import com.truckplan.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "companies")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Company extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(
        name = "company_name",
        nullable = false,
        length = 255
    )
    private String companyName;

    @Column(
        name = "contact_email",
        length = 255
    )
    private String contactEmail;

    @Column(
        name = "contact_phone",
        length = 50
    )
    private String contactPhone;

    @Enumerated(EnumType.STRING)
    @Column(
        name = "status",
        nullable = false,
        length = 20
    )
    private CompanyStatus status;
}
