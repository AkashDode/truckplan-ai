
package com.truckplan.document.controller;

import com.truckplan.document.dto.DocumentFile;
import com.truckplan.document.dto.DocumentResponse;
import com.truckplan.document.service.DocumentService;

import lombok.RequiredArgsConstructor;

import org.springframework.core.io.Resource;

import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequestMapping("/api/documents")
@RequiredArgsConstructor
public class DocumentController {

    private final DocumentService documentService;

    @GetMapping
    public ResponseEntity<List<DocumentResponse>> getAllDocuments(
            Authentication authentication
    ) {

        return ResponseEntity.ok(
                documentService.getAllDocuments(
                        authentication.getName()
                )
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<DocumentResponse> getDocument(
            @PathVariable Long id,
            Authentication authentication
    ) {

        return ResponseEntity.ok(
                documentService.getDocument(
                        id,
                        authentication.getName()
                )
        );
    }

    @PostMapping(
            path = {"", "/upload"},
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<DocumentResponse> uploadDocument(

            @RequestParam("file")
            MultipartFile file,

            @RequestParam("documentType")
            String documentType,

            @RequestParam(value = "referenceNumber", required = false)
            String referenceNumber,

            @RequestParam(value = "description", required = false)
            String description,

            @RequestParam(value = "orderId", required = false)
            Long orderId,

            @RequestParam(value = "dispatchId", required = false)
            Long dispatchId,

            @RequestParam(value = "shipmentId", required = false)
            Long shipmentId,

            Authentication authentication
    ) {

        DocumentResponse response =
                documentService.uploadDocument(
                        file,
                        documentType,
                        referenceNumber,
                        description,
                        orderId,
                        dispatchId,
                        shipmentId,
                        authentication.getName()
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<Resource> downloadDocument(
            @PathVariable Long id,
            Authentication authentication
    ) {

        DocumentFile documentFile =
                documentService.downloadDocument(
                        id,
                        authentication.getName()
                );

        ContentDisposition disposition =
                ContentDisposition.attachment()
                        .filename(
                                documentFile.getFileName(),
                                StandardCharsets.UTF_8
                        )
                        .build();

        return ResponseEntity.ok()
                .contentType(
                        MediaType.parseMediaType(
                                documentFile.getContentType()
                        )
                )
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        disposition.toString()
                )
                .body(documentFile.getResource());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDocument(
            @PathVariable Long id,
            Authentication authentication
    ) {

        documentService.deleteDocument(
                id,
                authentication.getName()
        );

        return ResponseEntity.noContent().build();
    }
}
