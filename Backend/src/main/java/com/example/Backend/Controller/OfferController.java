package com.example.Backend.Controller;

import com.example.Backend.Model.Car;
import com.example.Backend.Model.Offer;
import com.example.Backend.Service.OfferServiceImplementation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/Offer")
public class OfferController {
    @Autowired
    private OfferServiceImplementation offerServiceImplementation;

    @PostMapping("/Insert")
    public void insert(@RequestBody Offer offer) {
        offerServiceImplementation.insert(offer);
    }

    @PostMapping("/Delete")
    public void delete(@RequestBody Long id) {
        offerServiceImplementation.delete(id);
    }

    @PostMapping("/Update")
    public void update(@RequestBody Offer offer) {
        offerServiceImplementation.update(offer);
    }

    @PostMapping("/GetByDest")
    public List<Offer>GetByDest(@RequestBody String location) {return offerServiceImplementation.GetByDest(location);}

    @GetMapping("/GetAll")
    public List<Offer>GetAll( ){return offerServiceImplementation.GetAll();}
}
