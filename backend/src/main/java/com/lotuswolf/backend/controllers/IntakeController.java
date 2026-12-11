package com.lotuswolf.backend.controllers;

import com.lotuswolf.backend.models.Client;
import com.lotuswolf.backend.models.Intake;
import com.lotuswolf.backend.repositories.ClientRepository;
import com.lotuswolf.backend.repositories.IntakeRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/intakes")
public class IntakeController {

    private final IntakeRepository intakeRepository;
    private final ClientRepository clientRepository;

    public IntakeController(IntakeRepository intakeRepository, ClientRepository clientRepository) {
        this.intakeRepository = intakeRepository;
        this.clientRepository = clientRepository;
    }


    // GET http://localhost:8080/api/intakes
    @GetMapping
    public ResponseEntity<List<Intake>> getAllIntakes() {
        return ResponseEntity.ok(intakeRepository.findAll()); // 200
    }


    // GET http://localhost:8080/api/intakes/1
    @GetMapping("/{id}")
    public ResponseEntity<Intake> getIntakeById(@PathVariable int id) {
        Intake intake = intakeRepository.findById(id).orElse(null);
        if (intake == null) {
            return ResponseEntity.notFound().build(); // 404
        }
        return ResponseEntity.ok(intake); // 200
    }


    // POST http://localhost:8080/api/intakes?clientId=1
    @PostMapping
    public ResponseEntity<Intake> createIntake(@RequestParam int clientId, @RequestBody Intake newIntake) {
        Client client = clientRepository.findById(clientId).orElse(null);
        if (client == null) {
            return ResponseEntity.notFound().build(); // 404
        }
        newIntake.setClient(client);
        Intake savedIntake = intakeRepository.save(newIntake);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedIntake); // 201
    }
}