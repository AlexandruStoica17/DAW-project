package com.example.Backend.Resository;

import com.example.Backend.Model.Car;
import com.example.Backend.Model.Offer;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OfferRepository extends CrudRepository<Offer, Long> {
    List<Offer> findByLocation(String location);

}
