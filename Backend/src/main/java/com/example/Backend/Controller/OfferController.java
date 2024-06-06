package com.example.Backend.Controller;

import com.example.Backend.Model.Car;
import com.example.Backend.Model.Offer;
import com.example.Backend.Service.OfferServiceImplementation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZonedDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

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
    public List<Offer> GetByDest(@RequestBody String location) {
        return offerServiceImplementation.GetByDest(location);
    }

    @GetMapping("/GetAll")
    public List<Offer> GetAll() {
        return offerServiceImplementation.GetAll();
    }

    @PostMapping("/GetByOfferId")
    public Offer GetByOfferId(@RequestBody Map<String, Long> request) {
        Long id = request.get("id");
        return offerServiceImplementation.GetByOfferId(id);
    }

    @GetMapping("/GetOfferPriceById")
    public Double getOfferPriceById(@RequestBody Map<String, Long> request) {
        Long id = request.get("id");
        return offerServiceImplementation.getOfferPriceById(id);
    }

    @PostMapping("/UpdateDates")
    public void updateDates(@RequestBody Map<String, Object> request) {
        Long id = ((Number) request.get("id")).longValue();
        ZonedDateTime startDate = ZonedDateTime.parse((String) request.get("startDate"));
        ZonedDateTime endDate = ZonedDateTime.parse((String) request.get("endDate"));
        offerServiceImplementation.updateOfferDates(id, startDate, endDate);
    }

    @PostMapping("/UpdateUnavailableDates")
    public void updateUnavailableDates(@RequestBody Map<String, Object> request) {
        Long id = ((Number) request.get("id")).longValue();
        List<String> dateStrings = (List<String>) request.get("unavailableDates");
        List<LocalDateTime> unavailableDateTimes = dateStrings.stream()
                .map(str -> LocalDateTime.parse(str.replace("Z", "")))
                .collect(Collectors.toList());
        offerServiceImplementation.updateUnavailableDates(id, unavailableDateTimes);
    }

    @PostMapping("/CheckUnavailableDates")
    public ResponseEntity<?> checkUnavailableDates(@RequestBody Map<String, Object> request) {
        Long id = ((Number) request.get("id")).longValue();
        List<String> dateStrings = (List<String>) request.get("dates");
        LocalDate startDate = LocalDate.parse(dateStrings.get(0));
        LocalDate endDate = LocalDate.parse(dateStrings.get(1));
        boolean areDatesUnavailable = offerServiceImplementation.checkUnavailableDates(id, startDate, endDate);
        if (areDatesUnavailable) {
            return ResponseEntity.badRequest().body("Perioada selectată este indisponibilă.");
        } else {
            return ResponseEntity.ok("Perioada selectată este disponibilă.");
        }
    }


}

