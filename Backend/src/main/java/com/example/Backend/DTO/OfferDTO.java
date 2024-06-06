package com.example.Backend.DTO;

import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZonedDateTime;
import java.util.List;

@Data
public class OfferDTO {

    private Long id;
    private String name;
    private Double review;
    private String location;
    private Double price;
    private Float feedback;
    private String url;
    private ZonedDateTime  startDate;
    private ZonedDateTime endDate;
    private Boolean status;
    private Integer perioada;
    @ElementCollection
    @Column(name = "blocked_dates")
    private List<LocalDate> blocked_dates;
}
