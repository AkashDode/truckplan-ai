
package com.truckplan.trailer.service;

import com.truckplan.company.entity.Company;
import com.truckplan.trailer.dto.TrailerRequest;
import com.truckplan.trailer.dto.TrailerResponse;
import com.truckplan.trailer.entity.Trailer;
import com.truckplan.trailer.repository.TrailerRepository;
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
public class TrailerService {

    private final TrailerRepository trailerRepository;
    private final UserRepository userRepository;

    public List<TrailerResponse> getAllTrailers(String username) {

        Company company = getCompany(username);

        return trailerRepository
                .findAllByCompany_IdOrderByIdDesc(company.getId())
                .stream()
                .map(TrailerResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public TrailerResponse getTrailerById(Long trailerId, String username) {

        Company company = getCompany(username);

        Trailer trailer = findTrailer(trailerId, company.getId());

        return TrailerResponse.from(trailer);
    }

    public TrailerResponse createTrailer(
            TrailerRequest request,
            String username
    ) {

        validateRequest(request);

        Company company = getCompany(username);

        if (trailerRepository.existsByCompany_IdAndTrailerNumber(
                company.getId(),
                request.getTrailerNumber().trim()
        )) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Trailer number already exists"
            );
        }

        Trailer trailer = new Trailer();

        trailer.setCompany(company);

        applyRequest(trailer, request);

        if (trailer.getStatus() == null) {
            trailer.setStatus("AVAILABLE");
        }

        Trailer savedTrailer = trailerRepository.save(trailer);

        return TrailerResponse.from(savedTrailer);
    }

    public TrailerResponse updateTrailer(
            Long trailerId,
            TrailerRequest request,
            String username
    ) {

        validateRequest(request);

        Company company = getCompany(username);

        Trailer trailer = findTrailer(trailerId, company.getId());

        if (trailerRepository.existsByCompany_IdAndTrailerNumberAndIdNot(
                company.getId(),
                request.getTrailerNumber().trim(),
                trailerId
        )) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Trailer number already exists"
            );
        }

        applyRequest(trailer, request);

        Trailer updatedTrailer = trailerRepository.save(trailer);

        return TrailerResponse.from(updatedTrailer);
    }

    public TrailerResponse updateTrailerStatus(
            Long trailerId,
            String status,
            String username
    ) {

        if (status == null || status.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Trailer status is required"
            );
        }

        Company company = getCompany(username);

        Trailer trailer = findTrailer(trailerId, company.getId());

        trailer.setStatus(status.trim().toUpperCase());

        return TrailerResponse.from(trailerRepository.save(trailer));
    }

    public void deleteTrailer(Long trailerId, String username) {

        Company company = getCompany(username);

        Trailer trailer = findTrailer(trailerId, company.getId());

        trailerRepository.delete(trailer);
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

    private Trailer findTrailer(Long trailerId, Long companyId) {

        return trailerRepository
                .findByIdAndCompany_Id(trailerId, companyId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Trailer not found"
                        )
                );
    }

    private void validateRequest(TrailerRequest request) {

        if (request == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Trailer request is required"
            );
        }

        if (request.getTrailerNumber() == null
                || request.getTrailerNumber().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Trailer number is required"
            );
        }

        if (request.getVin() == null || request.getVin().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "VIN is required"
            );
        }

        if (request.getCapacity() != null
                && request.getCapacity().signum() < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Trailer capacity cannot be negative"
            );
        }
    }

    private void applyRequest(Trailer trailer, TrailerRequest request) {

        trailer.setTrailerNumber(request.getTrailerNumber().trim());
        trailer.setTrailerType(clean(request.getTrailerType()));
        trailer.setVin(clean(request.getVin()));
        trailer.setCapacity(request.getCapacity());

        String status = clean(request.getStatus());

        if (status != null) {
            trailer.setStatus(status.toUpperCase());
        }
    }

    private String clean(String value) {

        if (value == null || value.isBlank()) {
            return null;
        }

        return value.trim();
    }
}
