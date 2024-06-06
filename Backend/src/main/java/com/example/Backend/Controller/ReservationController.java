package com.example.Backend.Controller;


import com.example.Backend.Model.Offer;
import com.example.Backend.Model.Reservation;
import com.example.Backend.Service.ReservationServiceImplementation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/Reservation")
public class ReservationController {
    @Autowired
    private ReservationServiceImplementation reservationServiceImplementation;
    @PostMapping("/Insert")
    public void insert(@RequestBody Reservation reservation) {
        reservationServiceImplementation.insert(reservation);
    }

    @PostMapping("/Delete")
    public void delete(@RequestBody Long id) {
        reservationServiceImplementation.delete(id);
    }

    @PostMapping("/Update")
    public void update(@RequestBody Reservation reservation) {
        reservationServiceImplementation.update(reservation);
    }
    @PostMapping("/GetById")
    public Reservation GetById(@RequestBody Long id) {return reservationServiceImplementation.getById(id);}
}
