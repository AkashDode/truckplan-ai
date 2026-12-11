
package com.truckplan.dispatch.controller;

import com.truckplan.dispatch.dto.DispatchRequest;
import com.truckplan.dispatch.dto.DispatchResponse;
import com.truckplan.dispatch.dto.DispatchStatusRequest;
import com.truckplan.dispatch.service.DispatchService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dispatches")
public class DispatchController {

    private final DispatchService dispatchService;

    public DispatchController(DispatchService dispatchService) {
        this.dispatchService = dispatchService;
    }

    @GetMapping
    public ResponseEntity<List<DispatchResponse>> getAllDispatches(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                dispatchService.getAllDispatches(authentication.getName())
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<DispatchResponse> getDispatchById(
            @PathVariable Long id,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                dispatchService.getDispatchById(id, authentication.getName())
        );
    }

    @PostMapping
    public ResponseEntity<DispatchResponse> createDispatch(
            @RequestBody DispatchRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                dispatchService.createDispatch(
                        request,
                        authentication.getName()
                )
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<DispatchResponse> updateDispatch(
            @PathVariable Long id,
            @RequestBody DispatchRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                dispatchService.updateDispatch(
                        id,
                        request,
                        authentication.getName()
                )
        );
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<DispatchResponse> updateDispatchStatus(
            @PathVariable Long id,
            @RequestBody DispatchStatusRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                dispatchService.updateDispatchStatus(
                        id,
                        request.getStatus(),
                        authentication.getName()
                )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDispatch(
            @PathVariable Long id,
            Authentication authentication
    ) {
        dispatchService.deleteDispatch(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}
