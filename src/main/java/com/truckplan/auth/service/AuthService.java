
package com.truckplan.auth.service;

import com.truckplan.auth.dto.AuthResponse;
import com.truckplan.auth.dto.LoginRequest;
import com.truckplan.auth.dto.RegisterRequest;

import com.truckplan.company.entity.Company;
import com.truckplan.company.entity.CompanyStatus;
import com.truckplan.company.repository.CompanyRepository;

import com.truckplan.security.service.JwtService;

import com.truckplan.user.entity.Role;
import com.truckplan.user.entity.User;
import com.truckplan.user.repository.RoleRepository;
import com.truckplan.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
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
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    // Register a new company and its administrator
    @Transactional
    public AuthResponse register(RegisterRequest request) {

        if (userRepository.existsByUsername(request.getUsername())) {
            throw new IllegalArgumentException(
                    "Username already exists");
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException(
                    "Email already exists");
        }

        // Create company
        Company company = Company.builder()
                .companyName(request.getCompanyName())
                .contactEmail(request.getEmail())
                .status(CompanyStatus.ACTIVE)
                .build();

        company = companyRepository.save(company);

        // Find default company administrator role
        Role role = roleRepository
                .findByRoleName("COMPANY_ADMIN")
                .orElseThrow(() ->
                        new IllegalStateException(
                                "Default role COMPANY_ADMIN not found"));

        // Create administrator user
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

        user = userRepository.save(user);

        // Generate JWT
        String token = jwtService.generateToken(user);

        return buildAuthResponse(user, token);
    }

    // Authenticate an existing user
    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {

        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                request.getUsername(),
                                request.getPassword()
                        )
                );

        String username = authentication.getName();

        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "User not found"));

        // Generate JWT
        String token = jwtService.generateToken(user);

        return buildAuthResponse(user, token);
    }

    // Build common authentication response
    private AuthResponse buildAuthResponse(
            User user,
            String token) {

        String role = user.getRoles()
                .stream()
                .map(Role::getRoleName)
                .findFirst()
                .orElse("USER");

        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .userId(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .companyId(user.getCompany().getId())
                .companyName(user.getCompany().getCompanyName())
                .role(role)
                .build();
    }
}
