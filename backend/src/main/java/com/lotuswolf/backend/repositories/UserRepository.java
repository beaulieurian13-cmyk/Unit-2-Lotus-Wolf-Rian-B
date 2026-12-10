package com.lotuswolf.backend.repositories;

import com.lotuswolf.backend.models.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Integer> {
}
