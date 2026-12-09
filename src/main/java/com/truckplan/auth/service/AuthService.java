package com.truckplan.auth.service;

import com.truckplan.auth.dto.RegisterRequest;
import com.truckplan.company.entity.Company;
import com.truckplan.company.entity.CompanyStatus;
import com.truckplan.company.repository.CompanyRepository;
import com.truckplan.user.entity.Role;
import com.truckplan.user.entity.User;
import com.truckplan.user.repository.RoleRepository;
import com.truckplan.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;

    private final RoleRepository roleRepository;

    private final CompanyRepository companyRepository;

    private final PasswordEncoder passwordEncoder;

    @Transactional
    public void register(RegisterRequest request) {

        if (userRepository.existsByUsername(
                request.getUsername())) {

            throw new RuntimeException(
                    "Username already exists");
        }

        if (userRepository.existsByEmail(
                request.getEmail())) {

            throw new RuntimeException(
                    "Email already exists");
        }

        Company company = Company.builder()
                .companyName(request.getCompanyName())
                .contactEmail(request.getEmail())
                .status(CompanyStatus.ACTIVE)
                .build();

        company = companyRepository.save(company);

        Role role = roleRepository
                .findByRoleName("COMPANY_ADMIN")
                .orElseThrow(() ->
                        new RuntimeException(
                                "Default role not found"));

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(
                        passwordEncoder.encode(
                                request.getPassword()))
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .enabled(true)
                .company(company)
                .build();

        user.getRoles().add(role);

        userRepository.save(user);
    }
}
