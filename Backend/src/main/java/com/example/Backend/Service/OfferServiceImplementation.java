package com.example.Backend.Service;

import com.example.Backend.Model.Car;
import com.example.Backend.Model.Offer;
import com.example.Backend.Resository.OfferRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZonedDateTime;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OfferServiceImplementation {
    @Autowired
    private OfferRepository offerRepository;

    public void insert(Offer offer) {
        offerRepository.save(offer);
    }

    public void delete(Long id) {
        offerRepository.deleteById(id);
    }

    public void update(Offer offer) {
        offerRepository.save(offer);
    }

    public List<Offer> GetByDest(String location) {
        return offerRepository.findByLocation(location);
    }

    public Offer GetByOfferId(Long id) {
        return offerRepository.findOfferById(id);
    }

    public List<Offer> GetAll() {
        return (List<Offer>) offerRepository.findAll();
    }

    public Double getOfferPriceById(Long id) {
        Offer offer = offerRepository.findOfferById(id);
        if (offer != null) {
            return offer.getPrice();
        } else {
            return null;
        }

    }
    public void updateOfferDates(Long id, ZonedDateTime startDate, ZonedDateTime endDate) {
        offerRepository.updateDatesById(id, startDate, endDate);
    }

    public void updateUnavailableDates(Long id, List<LocalDateTime> dates) {
        Offer offer = offerRepository.findById(id).orElse(null);
        if (offer != null) {
            // Convertim fiecare LocalDateTime în LocalDate
            List<LocalDate> localDates = dates.stream()
                    .map(LocalDateTime::toLocalDate)
                    .collect(Collectors.toList());
            // Adaugăm datele noi la lista existentă de date indisponibile
            offer.getUnavailableDates().addAll(localDates);
            offerRepository.save(offer);
        }
    }
    public boolean checkUnavailableDates(Long id, LocalDate startDate, LocalDate endDate) {
        Offer offer = offerRepository.findById(id).orElse(null);
        if (offer != null) {
            List<LocalDate> unavailableDates = offer.getUnavailableDates();
            for (LocalDate date = startDate; date.isBefore(endDate.plusDays(1)); date = date.plusDays(1)) {
                if (unavailableDates.contains(date)) {
                    return true; // Data este indisponibilă
                }
            }
        }
        return false; // Datele sunt disponibile
    }

}

