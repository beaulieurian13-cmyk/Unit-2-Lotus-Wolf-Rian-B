package com.lotuswolf.backend.controllers;

import com.lotuswolf.backend.models.Client;
import com.lotuswolf.backend.models.User;
import com.lotuswolf.backend.repositories.ClientRepository;
import com.lotuswolf.backend.repositories.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clients")
public class ClientController {

    private final ClientRepository clientRepository;
    private final UserRepository userRepository;

    public ClientController(ClientRepository clientRepository, UserRepository userRepository) {
        this.clientRepository = clientRepository;
        this.userRepository = userRepository;
    }


    // GET http://localhost:8080/api/clients
    @GetMapping
    public ResponseEntity<List<Client>> getAllClients() {
        return ResponseEntity.ok(clientRepository.findAll()); // 200
    }


    // GET http://localhost:8080/api/clients/1
    @GetMapping("/{id}")
    public ResponseEntity<Client> getClientById(@PathVariable int id) {
        Client client = clientRepository.findById(id).orElse(null);
        if (client == null) {
            return ResponseEntity.notFound().build(); // 404
        }
        return ResponseEntity.ok(client); // 200
    }


    // POST http://localhost:8080/api/clients?userId=1
    @PostMapping
    public ResponseEntity<Client> createClient(@RequestParam int userId, @RequestBody Client newClient) {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) {
            return ResponseEntity.notFound().build(); // 404
        }
        newClient.setUser(user);
        Client savedClient = clientRepository.save(newClient);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedClient); // 201
    }
}