package com.truckplan.trailer.repository;

import com.truckplan.trailer.entity.Trailer;

import jakarta.persistence.LockModeType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TrailerRepository extends JpaRepository<Trailer, Long> {

    List<Trailer> findAllByCompany_IdOrderByIdDesc(Long companyId);

    Optional<Trailer> findByIdAndCompany_Id(
            Long trailerId,
            Long companyId
    );

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
        SELECT t FROM Trailer t
        WHERE t.id = :trailerId
        AND t.company.id = :companyId
    """)
    Optional<Trailer> findByIdAndCompany_IdForUpdate(
            @Param("trailerId") Long trailerId,
            @Param("companyId") Long companyId
    );

    boolean existsByCompany_IdAndTrailerNumber(
            Long companyId,
            String trailerNumber
    );

    boolean existsByCompany_IdAndTrailerNumberAndIdNot(
            Long companyId,
            String trailerNumber,
            Long trailerId
    );
}
