
package com.truckplan.document.repository;

import com.truckplan.document.entity.Document;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DocumentRepository
        extends JpaRepository<Document, Long> {

    List<Document> findAllByCompany_IdOrderByUploadedAtDesc(
            Long companyId
    );

    Optional<Document> findByIdAndCompany_Id(
            Long documentId,
            Long companyId
    );
}
