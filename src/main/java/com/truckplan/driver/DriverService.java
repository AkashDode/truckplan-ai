
package com.truckplan.driver.service;

import com.truckplan.company.entity.Company;
import com.truckplan.dispatch.repository.DispatchRepository;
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

    private static final List<String> ACTIVE_DISPATCH_STATUSES = List.of(
            "PENDING",
            "ASSIGNED",
            "IN_TRANSIT"
    );

    private final DriverRepository driverRepository;
    private final DispatchRepository dispatchRepository;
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

        String requestedStatus = clean(request.getStatus());

        if ("ON_DUTY".equals(
                requestedStatus == null
                        ? null
                        : normalizeStatus(requestedStatus)
        )) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "ON_DUTY status is managed automatically by dispatch assignment"
            );
        }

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

        Driver driver = findDriverForUpdate(
                driverId,
                company.getId()
        );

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

        String requestedStatus = clean(request.getStatus());

        if (requestedStatus != null) {

            String normalizedStatus = normalizeStatus(requestedStatus);

            if ("ON_DUTY".equals(normalizedStatus)) {

                boolean alreadyOnDuty = "ON_DUTY".equals(
                        normalizeStatus(driver.getStatus())
                );

                boolean hasActiveDispatch = hasActiveDispatch(
                        driverId,
                        company.getId()
                );

                // Allow editing driver details without changing a valid
                // dispatch-managed ON_DUTY status.
                if (!alreadyOnDuty || !hasActiveDispatch) {
                    throw new ResponseStatusException(
                            HttpStatus.CONFLICT,
                            "ON_DUTY status is managed automatically by dispatch assignment"
                    );
                }

            } else {

                validateManualStatusChange(
                        driver,
                        normalizedStatus,
                        company.getId()
                );
            }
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

        if ("ON_DUTY".equals(normalizedStatus)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "ON_DUTY status is managed automatically by dispatch assignment"
            );
        }

        Company company = getCompany(username);

        Driver driver = findDriverForUpdate(
                driverId,
                company.getId()
        );

        validateManualStatusChange(
                driver,
                normalizedStatus,
                company.getId()
        );

        driver.setStatus(normalizedStatus);

        return DriverResponse.from(driverRepository.save(driver));
    }

    public void deleteDriver(Long driverId, String username) {

        Company company = getCompany(username);

        Driver driver = findDriverForUpdate(
                driverId,
                company.getId()
        );

        if (hasActiveDispatch(driverId, company.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Cannot delete a driver assigned to an active dispatch"
            );
        }

        driverRepository.delete(driver);
    }

    private void validateManualStatusChange(
            Driver driver,
            String requestedStatus,
            Long companyId
    ) {

        if ("ON_DUTY".equals(requestedStatus)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "ON_DUTY status is managed automatically by dispatch assignment"
            );
        }

        if (hasActiveDispatch(driver.getId(), companyId)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Driver has an active dispatch. Complete or cancel the dispatch before changing driver status."
            );
        }
    }

    private boolean hasActiveDispatch(
            Long driverId,
            Long companyId
    ) {

        return dispatchRepository
                .existsByDriver_IdAndCompany_IdAndStatusIn(
                        driverId,
                        companyId,
                        ACTIVE_DISPATCH_STATUSES
                );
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

    private Driver findDriverForUpdate(
            Long driverId,
            Long companyId
    ) {

        return driverRepository
                .findByIdAndCompany_IdForUpdate(
                        driverId,
                        companyId
                )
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
            String normalizedStatus = normalizeStatus(status);

            // ON_DUTY is not assigned through normal driver editing.
            // The only permitted unchanged ON_DUTY case was validated
            // in updateDriver() for an active dispatch.
            if (!"ON_DUTY".equals(normalizedStatus)) {
                driver.setStatus(normalizedStatus);
            }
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
