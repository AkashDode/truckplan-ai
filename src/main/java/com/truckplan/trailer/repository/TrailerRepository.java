
package com.truckplan.trailer.repository;

import com.truckplan.trailer.entity.Trailer;

import org.springframework.data.jpa.repository.JpaRepository;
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
