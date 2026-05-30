package com.smartpg.backend.service;

import com.smartpg.backend.model.Booking;
import com.smartpg.backend.model.Room;
import com.smartpg.backend.repository.BookingRepository;
import com.smartpg.backend.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class BookingService {
    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;

    @Transactional
    public Booking bookRoom(Booking booking) {
        Room room = roomRepository.findById(booking.getRoom().getId())
                .orElseThrow(() -> new RuntimeException("Room not found"));

        if (room.getAvailableCapacity() <= 0) {
            throw new RuntimeException("No availability in this room");
        }

        // Update availability
        room.setAvailableCapacity(room.getAvailableCapacity() - 1);
        roomRepository.save(room);

        booking.setStatus("CONFIRMED");
        return bookingRepository.save(booking);
    }

    @Transactional
    public void cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (!"CANCELLED".equals(booking.getStatus())) {
            Room room = booking.getRoom();
            room.setAvailableCapacity(room.getAvailableCapacity() + 1);
            roomRepository.save(room);

            booking.setStatus("CANCELLED");
            bookingRepository.save(booking);
        }
    }
}
