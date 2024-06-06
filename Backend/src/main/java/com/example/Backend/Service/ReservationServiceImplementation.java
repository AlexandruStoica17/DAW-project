package com.example.Backend.Service;


import com.example.Backend.Model.Offer;
import com.example.Backend.Model.Reservation;
import com.example.Backend.Resository.OfferRepository;
import com.example.Backend.Resository.ReservationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReservationServiceImplementation {
    @Autowired
    private ReservationRepository reservationRepository;

    public void insert(Reservation reservation) {
        reservationRepository.save(reservation);
    }

    public void delete(Long id) {
        reservationRepository.deleteById(id);
    }

    public void update(Reservation reservation) {
        reservationRepository.save(reservation);
    }

    public Reservation getById(Long id) {
        return reservationRepository.findById(id).orElse(null);
    }

}
