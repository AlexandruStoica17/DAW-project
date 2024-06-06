package com.example.Backend.Model;

import jakarta.persistence.*;
import lombok.Data;
import java.util.List;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZonedDateTime;

@Data
@Entity


public class Offer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
   private String name;
    private Double review;
    private String location;
    private Double price;
    private Float feedback;
    private String url;
    private ZonedDateTime startDate;
    private ZonedDateTime  endDate;
    private Boolean status;
    private Integer perioada;
    @ElementCollection
    @Column(name = "blocked_dates")
    private List<LocalDate> unavailableDates;

}
