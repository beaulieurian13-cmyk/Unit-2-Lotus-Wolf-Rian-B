package com.lotuswolf.backend.controllers;

import com.lotuswolf.backend.dto.request.LoginRequestDTO;
import com.lotuswolf.backend.dto.response.LoginResponseDTO;
import com.lotuswolf.backend.models.User;
import com.lotuswolf.backend.repositories.UserRepository;
import com.lotuswolf.backend.utils.JwtTokenUtil;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenUtil jwtTokenUtil;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtTokenUtil jwtTokenUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenUtil = jwtTokenUtil;
    }

    // POST http://localhost:8080/api/auth/login
    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@Valid @RequestBody LoginRequestDTO login) {
        User user = userRepository.findByEmail(login.getEmail()).orElse(null);
        if (user == null
                || !"ADMIN".equals(user.getRole())
                || !passwordEncoder.matches(login.getPassword(), user.getPasswordHash())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        String token = jwtTokenUtil.generateToken(user.getEmail());
        return ResponseEntity.ok(new LoginResponseDTO(token, user.getEmail(), user.getFirstName()));
    }
}
