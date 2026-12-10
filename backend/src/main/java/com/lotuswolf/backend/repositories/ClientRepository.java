package com.lotuswolf.backend.repositories;

import com.lotuswolf.backend.models.Client;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClientRepository extends JpaRepository<Client, Integer> {
}
