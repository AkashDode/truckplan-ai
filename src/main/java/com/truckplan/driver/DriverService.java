
package com.truckplan.driver.service;

import com.truckplan.company.entity.Company;
import com.truckplan.driver.dto.DriverRequest;
import com.truckplan.driver.dto.DriverResponse;
import com.truckplan.driver.entity.Driver;
import com.truckplan.driver.repository.DriverRepository;
import com.truckplan.user.entity.User;
import com.truckplan.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Transactional
public class DriverService {

    private static final Set<String> VALID_STATUSES = Set.of(
            "AVAILABLE",
            "ON_DUTY",
            "ON_LEAVE",
            "INACTIVE"
    );

    private final DriverRepository driverRepository;
    private final UserRepository userRepository;

    public List<DriverResponse> getAllDrivers(String username) {

        Company company = getCompany(username);

        return driverRepository
                .findAllByCompany_IdOrderByIdDesc(company.getId())
                .stream()
                .map(DriverResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public DriverResponse getDriverById(Long driverId, String username) {

        Company company = getCompany(username);

        Driver driver = findDriver(driverId, company.getId());

        return DriverResponse.from(driver);
    }

    public DriverResponse createDriver(
            DriverRequest request,
            String username
    ) {

        validateRequest(request);

        Company company = getCompany(username);

        String licenseNumber = request.getLicenseNumber().trim();

        if (driverRepository.existsByCompany_IdAndLicenseNumber(
                company.getId(),
                licenseNumber
        )) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "License number already exists"
            );
        }

        Driver driver = new Driver();

        driver.setCompany(company);

        applyRequest(driver, request);

        if (driver.getStatus() == null) {
            driver.setStatus("AVAILABLE");
        }

        Driver savedDriver = driverRepository.save(driver);

        return DriverResponse.from(savedDriver);
    }

    public DriverResponse updateDriver(
            Long driverId,
            DriverRequest request,
            String username
    ) {

        validateRequest(request);

        Company company = getCompany(username);

        Driver driver = findDriver(driverId, company.getId());

        String licenseNumber = request.getLicenseNumber().trim();

        if (driverRepository.existsByCompany_IdAndLicenseNumberAndIdNot(
                company.getId(),
                licenseNumber,
                driverId
        )) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "License number already exists"
            );
        }

        applyRequest(driver, request);

        Driver updatedDriver = driverRepository.save(driver);

        return DriverResponse.from(updatedDriver);
    }

    public DriverResponse updateDriverStatus(
            Long driverId,
            String status,
            String username
    ) {

        String normalizedStatus = normalizeStatus(status);

        Company company = getCompany(username);

        Driver driver = findDriver(driverId, company.getId());

        driver.setStatus(normalizedStatus);

        return DriverResponse.from(driverRepository.save(driver));
    }

    public void deleteDriver(Long driverId, String username) {

        Company company = getCompany(username);

        Driver driver = findDriver(driverId, company.getId());

        driverRepository.delete(driver);
    }

    private Company getCompany(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "Authenticated user not found"
                        )
                );

        Company company = user.getCompany();

        if (company == null) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "User is not associated with a company"
            );
        }

        return company;
    }

    private Driver findDriver(Long driverId, Long companyId) {

        return driverRepository
                .findByIdAndCompany_Id(driverId, companyId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Driver not found"
                        )
                );
    }

    private void validateRequest(DriverRequest request) {

        if (request == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Driver request is required"
            );
        }

        if (isBlank(request.getFirstName())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "First name is required"
            );
        }

        if (isBlank(request.getLastName())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Last name is required"
            );
        }

        if (isBlank(request.getPhone())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Phone number is required"
            );
        }

        if (isBlank(request.getLicenseNumber())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "License number is required"
            );
        }

        if (isBlank(request.getLicenseState())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "License state is required"
            );
        }

        if (request.getLicenseExpiry() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "License expiry date is required"
            );
        }

        if (request.getLicenseExpiry().isBefore(
                java.time.LocalDate.now()
        )) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "License expiry date cannot be in the past"
            );
        }

        if (request.getStatus() != null
                && !request.getStatus().isBlank()) {
            normalizeStatus(request.getStatus());
        }
    }

    private void applyRequest(Driver driver, DriverRequest request) {

        driver.setFirstName(request.getFirstName().trim());
        driver.setLastName(request.getLastName().trim());
        driver.setPhone(request.getPhone().trim());
        driver.setEmail(clean(request.getEmail()));
        driver.setLicenseNumber(request.getLicenseNumber().trim());
        driver.setLicenseState(request.getLicenseState().trim());
        driver.setLicenseExpiry(request.getLicenseExpiry());

        String status = clean(request.getStatus());

        if (status != null) {
            driver.setStatus(normalizeStatus(status));
        }
    }

    private String normalizeStatus(String status) {

        if (isBlank(status)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Driver status is required"
            );
        }

        String normalized = status.trim().toUpperCase();

        if (!VALID_STATUSES.contains(normalized)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid driver status. Allowed values: "
                            + VALID_STATUSES
            );
        }

        return normalized;
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    private String clean(String value) {

        if (isBlank(value)) {
            return null;
        }

        return value.trim();
    }
}
