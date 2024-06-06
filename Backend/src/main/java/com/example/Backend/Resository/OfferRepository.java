package com.example.Backend.Resository;

import com.example.Backend.Model.Car;
import com.example.Backend.Model.Offer;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZonedDateTime;
import java.util.List;

@Repository
public interface OfferRepository extends CrudRepository<Offer, Long> {
    List<Offer> findByLocation(String location);
    Offer findOfferById(Long id);
    Offer findOfferByPrice(Double price);
    @Modifying
    @Transactional
    @Query("UPDATE Offer o SET o.startDate = :startDate, o.endDate = :endDate WHERE o.id = :id")
    void updateDatesById(@Param("id") Long id, @Param("startDate") ZonedDateTime startDate, @Param("endDate") ZonedDateTime  endDate);

    @Modifying
    @Transactional
    @Query("UPDATE Offer o SET o.unavailableDates = :dates WHERE o.id = :id")
    void updateUnavailableDates(@Param("id") Long id, @Param("dates") List<LocalDate> dates);
}
