package com.truckplan.auth.controller;

import com.truckplan.auth.dto.LoginRequest;
import com.truckplan.auth.dto.RegisterRequest;
import com.truckplan.auth.service.AuthService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @GetMapping("/health")
    public String health() {
        return "TruckPlan AI Authentication Service Running";
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @RequestBody RegisterRequest request) {

        try {

            authService.register(request);

            return ResponseEntity.ok(
                    "Registration Successful");

        } catch (RuntimeException ex) {

            return ResponseEntity.status(409)
                    .body(ex.getMessage());

        } catch (Exception ex) {

            return ResponseEntity.badRequest()
                    .body(ex.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody LoginRequest request) {

        return ResponseEntity.ok(
                "Login API Working");
    }
}