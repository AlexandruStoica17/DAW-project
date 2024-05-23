package com.example.Backend.Service;

import com.example.Backend.Model.Car;
import com.example.Backend.Model.Offer;
import com.example.Backend.Resository.OfferRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OfferServiceImplementation {
    @Autowired
    private OfferRepository offerRepository;

    public void insert(Offer offer) {
        offerRepository.save(offer);
    }

    public void delete(Long id){
        offerRepository.deleteById(id);
    }

    public void update(Offer offer) {
        offerRepository.save(offer);
    }

    public List<Offer> GetByDest(String location){
        return offerRepository.findByLocation(location);
    }
    public List<Offer> GetAll(){
        return (List<Offer>) offerRepository.findAll();
    }

}

