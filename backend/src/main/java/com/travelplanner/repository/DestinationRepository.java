package com.travelplanner.repository;

import com.travelplanner.entity.Destination;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface DestinationRepository extends JpaRepository<Destination, Long> {
    
    Optional<Destination> findByCountryCode(String countryCode);
    
    @Query("SELECT d FROM Destination d WHERE " +
           "LOWER(d.country) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(d.capital) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(d.region) LIKE LOWER(CONCAT('%', :query, '%'))")
    Page<Destination> searchDestinations(@Param("query") String query, Pageable pageable);
}
