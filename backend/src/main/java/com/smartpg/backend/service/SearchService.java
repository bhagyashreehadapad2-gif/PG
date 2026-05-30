package com.smartpg.backend.service;

import com.smartpg.backend.dto.PGSearchResponse;
import com.smartpg.backend.model.PG;
import com.smartpg.backend.model.Room;
import com.smartpg.backend.repository.PGRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SearchService {
    private final PGRepository pgRepository;

    public List<PGSearchResponse> searchPGs(Double userLat, Double userLon, String city) {
        List<PG> pgs = (city != null && !city.isEmpty()) ? pgRepository.findByCity(city) : pgRepository.findAll();

        return pgs.stream()
                .map(pg -> mapToResponse(pg, userLat, userLon))
                .sorted((a, b) -> b.getOverallScore().compareTo(a.getOverallScore()))
                .collect(Collectors.toList());
    }

    private PGSearchResponse mapToResponse(PG pg, Double userLat, Double userLon) {
        Double pgLat = pg.getLatitude();
        Double pgLon = pg.getLongitude();

        double distance = (pgLat != null && pgLon != null)
                ? calculateDistance(userLat != null ? userLat : 0.0, userLon != null ? userLon : 0.0, pgLat, pgLon)
                : 0.0;

        int availableRooms = (pg.getRooms() != null) ? pg.getRooms().stream()
                .filter(room -> room.getAvailableCapacity() != null)
                .mapToInt(Room::getAvailableCapacity)
                .sum() : 0;

        double overallScore = calculateOverallScore(pg, distance, availableRooms);

        PGSearchResponse response = new PGSearchResponse();
        response.setId(pg.getId());
        response.setName(pg.getName());
        response.setCity(pg.getCity());
        response.setAddress(pg.getAddress());
        response.setRating(pg.getRating() != null ? pg.getRating() : 0.0);

        int trustScore = 0;
        if (pg.getOwner() != null && pg.getOwner().getTrustScore() != null) {
            trustScore = pg.getOwner().getTrustScore();
        }
        response.setTrustScore(trustScore);

        response.setDistance(distance);
        response.setOverallScore(overallScore);
        response.setAvailableRooms(availableRooms);
        return response;
    }

    private double calculateDistance(double lat1, double lon1, double lat2, double lon2) {
        if (lat1 == 0 || lon1 == 0)
            return 0.0;
        final int R = 6371; // Earth radius in km
        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);
        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                        * Math.sin(lonDistance / 2) * Math.sin(lonDistance / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    private double calculateOverallScore(PG pg, double distance, int availableRooms) {
        // Higher Rating = Better (0-5 scale)
        // Higher TrustScore = Better (0-100 scale)
        // Lower Distance = Better
        // More Availability = Slightly Better

        double rating = pg.getRating() != null ? pg.getRating() : 0.0;
        double ratingScore = rating * 20; // Scale to 0-100

        double trustScore = 0;
        if (pg.getOwner() != null && pg.getOwner().getTrustScore() != null) {
            trustScore = pg.getOwner().getTrustScore();
        }

        double distancePenalty = Math.min(distance * 5, 50); // Max penalty of 50 for distance
        double availabilityBonus = availableRooms > 0 ? 10 : 0;

        return (ratingScore * 0.4) + (trustScore * 0.3) - (distancePenalty * 0.2) + availabilityBonus;
    }
}
