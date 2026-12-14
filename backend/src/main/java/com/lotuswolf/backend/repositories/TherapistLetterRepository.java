package com.lotuswolf.backend.repositories;

import com.lotuswolf.backend.models.TherapistLetter;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TherapistLetterRepository extends JpaRepository<TherapistLetter, Integer> {
    Optional<TherapistLetter> findByIntakeId(int intakeId);

    boolean existsByIntakeId(int intakeId);

}