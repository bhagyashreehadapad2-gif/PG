package com.smartpg.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import com.smartpg.backend.model.*;
import com.smartpg.backend.repository.*;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	@Bean
	CommandLineRunner initData(UserRepository userRepository, PGRepository pgRepository,
			RoomRepository roomRepository) {
		return args -> {
			if (userRepository.count() > 0)
				return;

			User owner = User.builder()
					.username("owner1")
					.password("password") // In real app use encoder, but for seed simple is fine for demo
					.email("owner@example.com")
					.role(Role.OWNER)
					.trustScore(95)
					.build();
			userRepository.save(owner);

			PG pg1 = PG.builder()
					.name("Luxury Stay PG")
					.city("Bangalore")
					.address("Koramangala 4th Block")
					.latitude(12.9345)
					.longitude(77.6266)
					.verified(true)
					.rating(4.5)
					.owner(owner)
					.build();
			pgRepository.save(pg1);

			PG pg2 = PG.builder()
					.name("Budget Comfort")
					.city("Bangalore")
					.address("HSR Layout Sector 2")
					.latitude(12.9103)
					.longitude(77.6450)
					.verified(true)
					.rating(3.8)
					.owner(owner)
					.build();
			pgRepository.save(pg2);

			roomRepository.save(
					Room.builder().pg(pg1).type("Single").price(12000.0).totalCapacity(5).availableCapacity(3).build());
			roomRepository.save(
					Room.builder().pg(pg2).type("Double").price(8000.0).totalCapacity(10).availableCapacity(8).build());

			System.out.println("Demo data seeded successfully!");
		};
	}
}
