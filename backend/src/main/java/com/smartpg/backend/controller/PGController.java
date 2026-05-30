package com.smartpg.backend.controller;

import com.smartpg.backend.dto.PGSearchResponse;
import com.smartpg.backend.model.PG;
import com.smartpg.backend.service.PGService;
import com.smartpg.backend.service.SearchService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pgs")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class PGController {
    private final SearchService searchService;
    private final PGService pgService;

    @GetMapping("/search")
    public List<PGSearchResponse> search(
            @RequestParam(required = false) String city,
            @RequestParam(defaultValue = "0") Double lat,
            @RequestParam(defaultValue = "0") Double lon) {
        return searchService.searchPGs(lat, lon, city);
    }

    @PostMapping
    public PG create(@RequestBody PG pg) {
        return pgService.createPG(pg);
    }

    @GetMapping("/unverified")
    public List<PG> getUnverified() {
        return pgService.getUnverifiedPGs();
    }

    @PatchMapping("/{id}/verify")
    public PG verify(@PathVariable Long id) {
        return pgService.verifyPG(id);
    }
}
