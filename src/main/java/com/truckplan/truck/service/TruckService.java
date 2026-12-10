package com.truckplan.truck.service;

import com.truckplan.company.entity.Company;
import com.truckplan.truck.dto.TruckRequest;
import com.truckplan.truck.dto.TruckResponse;
import com.truckplan.truck.entity.Truck;
import com.truckplan.truck.repository.TruckRepository;
import com.truckplan.user.entity.User;
import com.truckplan.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class TruckService {

    private final TruckRepository truckRepository;
    private final UserRepository userRepository;

    public List<TruckResponse> getAllTrucks(String username) {

        Company company = getCompany(username);

        return truckRepository
                .findAllByCompany_IdOrderByIdDesc(company.getId())
                .stream()
                .map(TruckResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public TruckResponse getTruckById(Long truckId, String username) {

        Company company = getCompany(username);

        Truck truck = findTruck(truckId, company.getId());

        return TruckResponse.from(truck);
    }

    public TruckResponse createTruck(
            TruckRequest request,
            String username
    ) {

        validateRequest(request);

        Company company = getCompany(username);

        if (truckRepository.existsByCompany_IdAndTruckNumber(
                company.getId(),
                request.getTruckNumber().trim()
        )) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Truck number already exists"
            );
        }

        Truck truck = new Truck();

        truck.setCompany(company);

        applyRequest(truck, request);

        if (truck.getStatus() == null) {
            truck.setStatus("AVAILABLE");
        }

        Truck savedTruck = truckRepository.save(truck);

        return TruckResponse.from(savedTruck);
    }

    public TruckResponse updateTruck(
            Long truckId,
            TruckRequest request,
            String username
    ) {

        validateRequest(request);

        Company company = getCompany(username);

        Truck truck = findTruck(truckId, company.getId());

        if (truckRepository.existsByCompany_IdAndTruckNumberAndIdNot(
                company.getId(),
                request.getTruckNumber().trim(),
                truckId
        )) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Truck number already exists"
            );
        }

        applyRequest(truck, request);

        Truck updatedTruck = truckRepository.save(truck);

        return TruckResponse.from(updatedTruck);
    }

    public TruckResponse updateTruckStatus(
            Long truckId,
            String status,
            String username
    ) {

        if (status == null || status.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Truck status is required"
            );
        }

        Company company = getCompany(username);

        Truck truck = findTruck(truckId, company.getId());

        truck.setStatus(status.trim().toUpperCase());

        return TruckResponse.from(truckRepository.save(truck));
    }

    public void deleteTruck(Long truckId, String username) {

        Company company = getCompany(username);

        Truck truck = findTruck(truckId, company.getId());

        truckRepository.delete(truck);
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

    private Truck findTruck(Long truckId, Long companyId) {

        return truckRepository
                .findByIdAndCompany_Id(truckId, companyId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Truck not found"
                        )
                );
    }

    private void validateRequest(TruckRequest request) {

        if (request == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Truck request is required"
            );
        }

        if (request.getTruckNumber() == null
                || request.getTruckNumber().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Truck number is required"
            );
        }

        if (request.getVin() == null || request.getVin().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "VIN is required"
            );
        }

        if (request.getMake() == null || request.getMake().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Truck make is required"
            );
        }

        if (request.getCurrentMileage() != null
                && request.getCurrentMileage() < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Mileage cannot be negative"
            );
        }
    }

    private void applyRequest(Truck truck, TruckRequest request) {

        truck.setTruckNumber(request.getTruckNumber().trim());
        truck.setVin(clean(request.getVin()));
        truck.setMake(clean(request.getMake()));
        truck.setModel(clean(request.getModel()));
        truck.setManufacturingYear(request.getManufacturingYear());
        truck.setLicensePlate(clean(request.getLicensePlate()));
        truck.setCurrentMileage(request.getCurrentMileage());

        String status = clean(request.getStatus());

        if (status != null) {
            truck.setStatus(status.toUpperCase());
        }
    }

    private String clean(String value) {

        if (value == null || value.isBlank()) {
            return null;
        }

        return value.trim();
    }
}