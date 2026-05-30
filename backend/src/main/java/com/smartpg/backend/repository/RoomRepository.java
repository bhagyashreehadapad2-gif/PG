package com.smartpg.backend.repository;

import com.smartpg.backend.model.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RoomRepository extends JpaRepository<Room, Long> {
    List<Room> findByPgId(Long pgId);
}
