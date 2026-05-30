package com.smartpg.backend.service;

import com.smartpg.backend.model.PG;
import com.smartpg.backend.repository.PGRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PGService {
    private final PGRepository pgRepository;

    public PG createPG(PG pg) {
        return pgRepository.save(pg);
    }

    public List<PG> getMyPGs(Long ownerId) {
        // Simple filter logic
        return pgRepository.findAll().stream()
                .filter(pg -> pg.getOwner().getId().equals(ownerId))
                .toList();
    }

    public PG verifyPG(Long pgId) {
        PG pg = pgRepository.findById(pgId)
                .orElseThrow(() -> new RuntimeException("PG not found"));
        pg.setVerified(true);
        return pgRepository.save(pg);
    }

    public List<PG> getUnverifiedPGs() {
        return pgRepository.findAll().stream()
                .filter(pg -> !pg.getVerified())
                .toList();
    }
}
