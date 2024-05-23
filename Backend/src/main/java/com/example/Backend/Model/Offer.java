package com.example.Backend.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;

@Data
@Entity


public class Offer {
    @Id
    private Long id;
    private String name;
    private Double review;
    private String location;
    private Double price;
    private Float feedback;
}
