
package com.truckplan.settings.controller;

import com.truckplan.settings.dto.*;
import com.truckplan.settings.service.SettingsService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/settings")
@RequiredArgsConstructor
public class SettingsController {

    private final SettingsService settingsService;

    @GetMapping("/account")
    public ResponseEntity<AccountResponse> getAccount(
            Authentication authentication) {

        return ResponseEntity.ok(
                settingsService.getAccount(authentication.getName()));
    }

    @PutMapping("/account")
    public ResponseEntity<AccountResponse> updateAccount(
            Authentication authentication,
            @Valid @RequestBody AccountUpdateRequest request) {

        return ResponseEntity.ok(
                settingsService.updateAccount(
                        authentication.getName(), request));
    }

    @GetMapping("/company")
    public ResponseEntity<CompanyResponse> getCompany(
            Authentication authentication) {

        return ResponseEntity.ok(
                settingsService.getCompany(authentication.getName()));
    }

    @PutMapping("/company")
    public ResponseEntity<CompanyResponse> updateCompany(
            Authentication authentication,
            @Valid @RequestBody CompanyUpdateRequest request) {

        return ResponseEntity.ok(
                settingsService.updateCompany(
                        authentication.getName(), request));
    }

    @PutMapping("/password")
    public ResponseEntity<Map<String, String>> changePassword(
            Authentication authentication,
            @Valid @RequestBody PasswordChangeRequest request) {

        settingsService.changePassword(
                authentication.getName(), request);

        return ResponseEntity.ok(
                Map.of("message", "Password changed successfully"));
    }
}
