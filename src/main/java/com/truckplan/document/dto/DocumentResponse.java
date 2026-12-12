
package com.truckplan.document.dto;

import com.truckplan.document.entity.Document;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class DocumentResponse {

    private Long id;

    private String documentName;
    private String fileName;
    private String documentType;
    private String referenceNumber;
    private String description;
    private String contentType;
    private Long fileSize;
    private LocalDateTime uploadedAt;

    private Long orderId;
    private String orderNumber;

    private Long dispatchId;

    private Long shipmentId;
    private String trackingNumber;

    public static DocumentResponse from(Document document) {

        DocumentResponse response = new DocumentResponse();

        response.setId(document.getId());

        response.setDocumentName(document.getDocumentName());
        response.setFileName(document.getFileName());
        response.setDocumentType(document.getDocumentType());
        response.setReferenceNumber(document.getReferenceNumber());
        response.setDescription(document.getDescription());
        response.setContentType(document.getContentType());
        response.setFileSize(document.getFileSize());
        response.setUploadedAt(document.getUploadedAt());

        if (document.getOrder() != null) {
            response.setOrderId(document.getOrder().getId());
            response.setOrderNumber(
                    document.getOrder().getOrderNumber()
            );
        }

        if (document.getDispatch() != null) {
            response.setDispatchId(document.getDispatch().getId());
        }

        if (document.getShipment() != null) {
            response.setShipmentId(document.getShipment().getId());
            response.setTrackingNumber(
                    document.getShipment().getTrackingNumber()
            );
        }

        return response;
    }
}
