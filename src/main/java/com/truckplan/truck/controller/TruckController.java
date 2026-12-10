package com.truckplan.truck.controller;

import com.truckplan.truck.dto.TruckRequest;
import com.truckplan.truck.dto.TruckResponse;
import com.truckplan.truck.dto.TruckStatusRequest;
import com.truckplan.truck.service.TruckService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trucks")
@RequiredArgsConstructor
public class TruckController {

    private final TruckService truckService;

    @GetMapping
    public ResponseEntity<List<TruckResponse>> getAllTrucks(
            Authentication authentication
    ) {

        return ResponseEntity.ok(
                truckService.getAllTrucks(authentication.getName())
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<TruckResponse> getTruckById(
            @PathVariable Long id,
            Authentication authentication
    ) {

        return ResponseEntity.ok(
                truckService.getTruckById(id, authentication.getName())
        );
    }

    @PostMapping
    public ResponseEntity<TruckResponse> createTruck(
            @RequestBody TruckRequest request,
            Authentication authentication
    ) {

        TruckResponse response = truckService.createTruck(
                request,
                authentication.getName()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TruckResponse> updateTruck(
            @PathVariable Long id,
            @RequestBody TruckRequest request,
            Authentication authentication
    ) {

        return ResponseEntity.ok(
                truckService.updateTruck(
                        id,
                        request,
                        authentication.getName()
                )
        );
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<TruckResponse> updateTruckStatus(
            @PathVariable Long id,
            @RequestBody TruckStatusRequest request,
            Authentication authentication
    ) {

        return ResponseEntity.ok(
                truckService.updateTruckStatus(
                        id,
                        request.getStatus(),
                        authentication.getName()
                )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTruck(
            @PathVariable Long id,
            Authentication authentication
    ) {

        truckService.deleteTruck(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}