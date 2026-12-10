package com.lotuswolf.backend.repositories;

import com.lotuswolf.backend.models.Intake;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IntakeRepository extends JpaRepository<Intake, Integer> {

}
