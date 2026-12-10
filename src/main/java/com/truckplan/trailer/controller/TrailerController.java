
package com.truckplan.trailer.controller;

import com.truckplan.trailer.dto.TrailerRequest;
import com.truckplan.trailer.dto.TrailerResponse;
import com.truckplan.trailer.dto.TrailerStatusRequest;
import com.truckplan.trailer.service.TrailerService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trailers")
@RequiredArgsConstructor
public class TrailerController {

    private final TrailerService trailerService;

    @GetMapping
    public ResponseEntity<List<TrailerResponse>> getAllTrailers(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                trailerService.getAllTrailers(authentication.getName())
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<TrailerResponse> getTrailerById(
            @PathVariable Long id,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                trailerService.getTrailerById(id, authentication.getName())
        );
    }

    @PostMapping
    public ResponseEntity<TrailerResponse> createTrailer(
            @RequestBody TrailerRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                trailerService.createTrailer(
                        request,
                        authentication.getName()
                )
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<TrailerResponse> updateTrailer(
            @PathVariable Long id,
            @RequestBody TrailerRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                trailerService.updateTrailer(
                        id,
                        request,
                        authentication.getName()
                )
        );
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<TrailerResponse> updateTrailerStatus(
            @PathVariable Long id,
            @RequestBody TrailerStatusRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                trailerService.updateTrailerStatus(
                        id,
                        request.getStatus(),
                        authentication.getName()
                )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTrailer(
            @PathVariable Long id,
            Authentication authentication
    ) {
        trailerService.deleteTrailer(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}
