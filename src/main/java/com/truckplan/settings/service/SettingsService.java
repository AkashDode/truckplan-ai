
package com.truckplan.settings.service;

import com.truckplan.company.entity.Company;
import com.truckplan.company.repository.CompanyRepository;
import com.truckplan.settings.dto.*;
import com.truckplan.user.entity.Role;
import com.truckplan.user.entity.User;
import com.truckplan.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class SettingsService {

    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;
    private final PasswordEncoder passwordEncoder;

    private User getAuthenticatedUser(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Authenticated user not found"));
    }

    private Company getUserCompany(User user) {
        if (user.getCompany() == null) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "User is not associated with a company");
        }

        return companyRepository.findById(user.getCompany().getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Company not found"));
    }

    private Set<String> getRoles(User user) {
        return user.getRoles().stream()
                .map(Role::getRoleName)
                .collect(Collectors.toSet());
    }

    private String getPrimaryRole(User user) {
        return getRoles(user).stream()
                .sorted()
                .findFirst()
                .orElse("USER");
    }

    private void requireCompanyAdmin(User user) {
        Set<String> roles = getRoles(user);

        if (!roles.contains("COMPANY_ADMIN")
                && !roles.contains("SUPER_ADMIN")) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You do not have permission to update company settings");
        }
    }

    @Transactional(readOnly = true)
    public AccountResponse getAccount(String username) {
        User user = getAuthenticatedUser(username);

        Company company = getUserCompany(user);

        return AccountResponse.builder()
                .userId(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .companyId(company.getId())
                .companyName(company.getCompanyName())
                .role(getPrimaryRole(user))
                .build();
    }

    public AccountResponse updateAccount(
            String username,
            AccountUpdateRequest request) {

        User user = getAuthenticatedUser(username);

        String email = request.getEmail().trim();

        if (userRepository.existsByEmailAndIdNot(
                email, user.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email address is already in use");
        }

        user.setFirstName(request.getFirstName().trim());
        user.setLastName(request.getLastName().trim());
        user.setEmail(email);

        userRepository.save(user);

        return getAccount(username);
    }

    @Transactional(readOnly = true)
    public CompanyResponse getCompany(String username) {
        User user = getAuthenticatedUser(username);
        Company company = getUserCompany(user);

        return CompanyResponse.builder()
                .companyId(company.getId())
                .companyName(company.getCompanyName())
                .contactEmail(company.getContactEmail())
                .contactPhone(company.getContactPhone())
                .status(company.getStatus())
                .build();
    }

    public CompanyResponse updateCompany(
            String username,
            CompanyUpdateRequest request) {

        User user = getAuthenticatedUser(username);

        requireCompanyAdmin(user);

        Company company = getUserCompany(user);

        company.setCompanyName(request.getCompanyName().trim());
        company.setContactEmail(
                request.getContactEmail() == null
                        ? null
                        : request.getContactEmail().trim());
        company.setContactPhone(
                request.getContactPhone() == null
                        ? null
                        : request.getContactPhone().trim());

        companyRepository.save(company);

        return getCompany(username);
    }

    public void changePassword(
            String username,
            PasswordChangeRequest request) {

        User user = getAuthenticatedUser(username);

        if (!passwordEncoder.matches(
                request.getCurrentPassword(),
                user.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Current password is incorrect");
        }

        if (!request.getNewPassword().equals(
                request.getConfirmPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "New password and confirmation do not match");
        }

        if (passwordEncoder.matches(
                request.getNewPassword(),
                user.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "New password must be different from current password");
        }

        user.setPassword(
                passwordEncoder.encode(request.getNewPassword()));

        userRepository.save(user);
    }
}
