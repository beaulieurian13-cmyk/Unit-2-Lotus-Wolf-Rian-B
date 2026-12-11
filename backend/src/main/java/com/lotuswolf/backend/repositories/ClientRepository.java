package com.lotuswolf.backend.repositories;

import com.lotuswolf.backend.models.Client;
import com.lotuswolf.backend.models.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ClientRepository extends JpaRepository<Client, Integer> {
    Optional<Client> findByUser(User user);
}
