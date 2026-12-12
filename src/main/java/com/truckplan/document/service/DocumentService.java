
package com.truckplan.document.service;

import com.truckplan.company.entity.Company;
import com.truckplan.user.entity.User;
import com.truckplan.user.repository.UserRepository;

import com.truckplan.order.entity.Order;
import com.truckplan.order.repository.OrderRepository;

import com.truckplan.dispatch.entity.Dispatch;
import com.truckplan.dispatch.repository.DispatchRepository;

import com.truckplan.shipment.entity.Shipment;
import com.truckplan.shipment.repository.ShipmentRepository;

import com.truckplan.document.dto.DocumentFile;
import com.truckplan.document.dto.DocumentResponse;
import com.truckplan.document.entity.Document;
import com.truckplan.document.repository.DocumentRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import org.springframework.security.core.userdetails.UsernameNotFoundException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DocumentService {

    private static final long MAX_FILE_SIZE =
            10L * 1024L * 1024L;

    private static final Set<String> ALLOWED_EXTENSIONS =
            Set.of(
                    "pdf",
                    "png",
                    "jpg",
                    "jpeg",
                    "doc",
                    "docx",
                    "xls",
                    "xlsx"
            );

    private final DocumentRepository documentRepository;
    private final UserRepository userRepository;
    private final OrderRepository orderRepository;
    private final DispatchRepository dispatchRepository;
    private final ShipmentRepository shipmentRepository;

    @Value("${truckplan.documents.storage-dir:./storage/documents}")
    private String storageDirectory;

    @Transactional(readOnly = true)
    public List<DocumentResponse> getAllDocuments(String username) {

        Company company = getCompany(username);

        return documentRepository
                .findAllByCompany_IdOrderByUploadedAtDesc(company.getId())
                .stream()
                .map(DocumentResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public DocumentResponse getDocument(
            Long documentId,
            String username
    ) {

        Company company = getCompany(username);

        Document document = findDocument(
                documentId,
                company.getId()
        );

        return DocumentResponse.from(document);
    }

    @Transactional
    public DocumentResponse uploadDocument(
            MultipartFile file,
            String documentType,
            String referenceNumber,
            String description,
            Long orderId,
            Long dispatchId,
            Long shipmentId,
            String username
    ) {

        Company company = getCompany(username);

        validateUpload(file, documentType);

        Order order = resolveOrder(orderId, company.getId());

        Dispatch dispatch =
                resolveDispatch(dispatchId, company.getId());

        Shipment shipment =
                resolveShipment(shipmentId, company.getId());

        validateAssociations(order, dispatch, shipment);

        if (dispatch != null && order == null) {
            order = dispatch.getOrder();
        }

        if (shipment != null) {
            if (order == null) {
                order = shipment.getOrder();
            }

            if (dispatch == null) {
                dispatch = shipment.getDispatch();
            }
        }

        String originalFileName = cleanOriginalFileName(
                file.getOriginalFilename()
        );

        String extension = getExtension(originalFileName);

        String storedFileName =
                UUID.randomUUID() + "." + extension;

        Path directory = Paths.get(storageDirectory)
                .toAbsolutePath()
                .normalize();

        Path destination = directory
                .resolve(storedFileName)
                .normalize();

        if (!destination.startsWith(directory)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid file name"
            );
        }

        try {
            Files.createDirectories(directory);

            file.transferTo(destination);

            Document document = new Document();

            document.setCompany(company);
            document.setOrder(order);
            document.setDispatch(dispatch);
            document.setShipment(shipment);

            document.setDocumentName(originalFileName);
            document.setFileName(originalFileName);
            document.setFilePath(destination.toString());

            document.setDocumentType(
                    documentType.trim().toUpperCase(Locale.ROOT)
            );

            document.setReferenceNumber(clean(referenceNumber));
            document.setDescription(clean(description));

            document.setContentType(resolveContentType(file, extension));
            document.setFileSize(file.getSize());

            try {
                Document saved =
                        documentRepository.saveAndFlush(document);

                return DocumentResponse.from(saved);

            } catch (RuntimeException exception) {
                Files.deleteIfExists(destination);
                throw exception;
            }

        } catch (IOException exception) {

            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Unable to store document",
                    exception
            );
        }
    }

    @Transactional(readOnly = true)
    public DocumentFile downloadDocument(
            Long documentId,
            String username
    ) {

        Company company = getCompany(username);

        Document document = findDocument(
                documentId,
                company.getId()
        );

        try {
            Path path = Paths.get(document.getFilePath())
                    .toAbsolutePath()
                    .normalize();

            Resource resource = new UrlResource(path.toUri());

            if (!resource.exists() || !resource.isReadable()) {
                throw new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Document file not found"
                );
            }

            return new DocumentFile(
                    resource,
                    document.getFileName(),
                    document.getContentType() == null
                            ? "application/octet-stream"
                            : document.getContentType()
            );

        } catch (IOException exception) {

            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Unable to read document",
                    exception
            );
        }
    }

    @Transactional
    public void deleteDocument(
            Long documentId,
            String username
    ) {

        Company company = getCompany(username);

        Document document = findDocument(
                documentId,
                company.getId()
        );

        Path path = Paths.get(document.getFilePath())
                .toAbsolutePath()
                .normalize();

        try {
            Files.deleteIfExists(path);
        } catch (IOException exception) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Unable to delete document file",
                    exception
            );
        }

        documentRepository.delete(document);
    }

    private Company getCompany(String username) {

        User user = userRepository
                .findByUsername(username)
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

    private Document findDocument(
            Long documentId,
            Long companyId
    ) {

        return documentRepository
                .findByIdAndCompany_Id(documentId, companyId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Document not found"
                        )
                );
    }

    private Order resolveOrder(
            Long orderId,
            Long companyId
    ) {

        if (orderId == null) {
            return null;
        }

        return orderRepository
                .findByIdAndCompany_Id(orderId, companyId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Order not found"
                        )
                );
    }

    private Dispatch resolveDispatch(
            Long dispatchId,
            Long companyId
    ) {

        if (dispatchId == null) {
            return null;
        }

        return dispatchRepository
                .findByIdAndCompany_Id(dispatchId, companyId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Dispatch not found"
                        )
                );
    }

    private Shipment resolveShipment(
            Long shipmentId,
            Long companyId
    ) {

        if (shipmentId == null) {
            return null;
        }

        return shipmentRepository
                .findByIdAndCompany_Id(shipmentId, companyId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Shipment not found"
                        )
                );
    }

    private void validateAssociations(
            Order order,
            Dispatch dispatch,
            Shipment shipment
    ) {

        if (order != null && dispatch != null
                && !dispatch.getOrder().getId().equals(order.getId())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Dispatch does not belong to the selected order"
            );
        }

        if (shipment != null) {

            if (order != null
                    && shipment.getOrder() != null
                    && !shipment.getOrder().getId().equals(order.getId())) {

                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Shipment does not belong to the selected order"
                );
            }

            if (dispatch != null
                    && shipment.getDispatch() != null
                    && !shipment.getDispatch().getId()
                            .equals(dispatch.getId())) {

                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Shipment does not belong to the selected dispatch"
                );
            }
        }
    }

    private void validateUpload(
            MultipartFile file,
            String documentType
    ) {

        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please select a file"
            );
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Maximum document size is 10 MB"
            );
        }

        if (documentType == null || documentType.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Document type is required"
            );
        }

        String originalName = cleanOriginalFileName(
                file.getOriginalFilename()
        );

        String extension = getExtension(originalName);

        if (!ALLOWED_EXTENSIONS.contains(extension)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Unsupported file type"
            );
        }
    }

    private String cleanOriginalFileName(String originalName) {

        if (originalName == null || originalName.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "File name is required"
            );
        }

        String cleaned = Paths.get(
                originalName.replace("\\", "/")
        ).getFileName().toString();

        if (cleaned.isBlank() || cleaned.length() > 255) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid file name"
            );
        }

        return cleaned;
    }

    private String getExtension(String fileName) {

        int dot = fileName.lastIndexOf('.');

        if (dot < 0 || dot == fileName.length() - 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "File extension is required"
            );
        }

        return fileName.substring(dot + 1)
                .toLowerCase(Locale.ROOT);
    }

    private String resolveContentType(
            MultipartFile file,
            String extension
    ) {

        if (file.getContentType() != null
                && !file.getContentType().isBlank()) {
            return file.getContentType();
        }

        return switch (extension) {
            case "pdf" -> "application/pdf";
            case "png" -> "image/png";
            case "jpg", "jpeg" -> "image/jpeg";
            case "doc" -> "application/msword";
            case "docx" ->
                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
            case "xls" -> "application/vnd.ms-excel";
            case "xlsx" ->
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            default -> "application/octet-stream";
        };
    }

    private String clean(String value) {

        if (value == null || value.isBlank()) {
            return null;
        }

        return value.trim();
    }
}
