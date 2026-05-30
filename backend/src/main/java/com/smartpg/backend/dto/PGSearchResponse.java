package com.smartpg.backend.dto;

import lombok.Data;

@Data
public class PGSearchResponse {
    private Long id;
    private String name;
    private String city;
    private String address;
    private Double rating;
    private Integer trustScore;
    private Double distance;
    private Double overallScore;
    private Integer availableRooms;
}
