package com.smartpg.backend.repository;

import com.smartpg.backend.model.PG;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PGRepository extends JpaRepository<PG, Long> {
    List<PG> findByCity(String city);

    List<PG> findByVerifiedTrue();
}
