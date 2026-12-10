
package com.truckplan.driver.controller;

import com.truckplan.driver.dto.DriverRequest;
import com.truckplan.driver.dto.DriverResponse;
import com.truckplan.driver.dto.DriverStatusRequest;
import com.truckplan.driver.service.DriverService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/drivers")
@RequiredArgsConstructor
public class DriverController {

    private final DriverService driverService;

    @GetMapping
    public ResponseEntity<List<DriverResponse>> getAllDrivers(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                driverService.getAllDrivers(authentication.getName())
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<DriverResponse> getDriverById(
            @PathVariable Long id,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                driverService.getDriverById(
                        id,
                        authentication.getName()
                )
        );
    }

    @PostMapping
    public ResponseEntity<DriverResponse> createDriver(
            @RequestBody DriverRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                driverService.createDriver(
                        request,
                        authentication.getName()
                )
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<DriverResponse> updateDriver(
            @PathVariable Long id,
            @RequestBody DriverRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                driverService.updateDriver(
                        id,
                        request,
                        authentication.getName()
                )
        );
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<DriverResponse> updateDriverStatus(
            @PathVariable Long id,
            @RequestBody DriverStatusRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                driverService.updateDriverStatus(
                        id,
                        request.getStatus(),
                        authentication.getName()
                )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDriver(
            @PathVariable Long id,
            Authentication authentication
    ) {
        driverService.deleteDriver(
                id,
                authentication.getName()
        );

        return ResponseEntity.noContent().build();
    }
}
