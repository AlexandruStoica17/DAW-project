package com.example.Backend.DTO;

import lombok.Data;
@Data
public class OfferDTO {

    private Long id;
    private String name;
    private Double review;
    private String location;
    private Double price;
    private Float feedback;
}
