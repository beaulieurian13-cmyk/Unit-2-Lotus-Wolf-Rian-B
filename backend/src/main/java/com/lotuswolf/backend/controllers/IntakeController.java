package com.lotuswolf.backend.controllers;

import com.lotuswolf.backend.dto.request.IntakeSubmissionDTO;
import com.lotuswolf.backend.dto.response.IntakeDetailDTO;
import com.lotuswolf.backend.dto.response.IntakeSummaryDTO;
import com.lotuswolf.backend.models.Client;
import com.lotuswolf.backend.models.Intake;
import com.lotuswolf.backend.models.TherapistLetter;
import com.lotuswolf.backend.models.User;
import com.lotuswolf.backend.repositories.ClientRepository;
import com.lotuswolf.backend.repositories.IntakeRepository;
import com.lotuswolf.backend.repositories.TherapistLetterRepository;
import com.lotuswolf.backend.repositories.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;


import java.util.ArrayList;
import java.util.List;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/intakes")
public class IntakeController {

    private final IntakeRepository intakeRepository;
    private final ClientRepository clientRepository;
    private final UserRepository userRepository;
    private final TherapistLetterRepository letterRepository;

    public IntakeController(IntakeRepository intakeRepository, ClientRepository clientRepository, UserRepository userRepository, TherapistLetterRepository letterRepository) {
        this.intakeRepository = intakeRepository;
        this.clientRepository = clientRepository;
        this.userRepository = userRepository;
        this.letterRepository = letterRepository;
    }


    // GET http://localhost:8080/api/intakes
    @GetMapping
    public ResponseEntity<List<IntakeSummaryDTO>> getAllIntakes() {
        List<IntakeSummaryDTO> summaries = new ArrayList<>();
        for (Intake intake : intakeRepository.findAll()) {
            IntakeSummaryDTO summary = new IntakeSummaryDTO();
            summary.setId(intake.getId());
            Client client = intake.getClient();
            User user = client.getUser();
            summary.setFirstName(user.getFirstName());
            summary.setLastName(user.getLastName());
            summary.setPreferredName(client.getPreferredName());
            summary.setSubmittedAt(intake.getSubmittedAt());
            summary.setStatus(intake.getStatus());
            summary.setAdminNotes(intake.getAdminNotes());
            summaries.add(summary);
        }
        return ResponseEntity.ok(summaries);

    }

    // GET http://localhost:8080/api/intakes/1
    @GetMapping("/{id}")
    public ResponseEntity<IntakeDetailDTO> getIntakeById(@PathVariable int id) {
        Intake intake = intakeRepository.findById(id).orElse(null);
        if (intake == null) {
            return ResponseEntity.notFound().build();
        }
        Client client = intake.getClient();
        User user = client.getUser();

        IntakeDetailDTO detail = new IntakeDetailDTO();
        detail.setIntake(intake);
        detail.setFirstName(user.getFirstName());
        detail.setLastName(user.getLastName());
        detail.setEmail(user.getEmail());
        detail.setPreferredName(client.getPreferredName());
        detail.setPhone(client.getPhone());
        detail.setAddress(client.getAddress());
        detail.setCity(client.getCity());
        detail.setState(client.getState());
        detail.setZipCode(client.getZipCode());
        detail.setHasLetter(letterRepository.existsByIntakeId(id));
        return ResponseEntity.ok(detail);
    }


    // POST http://localhost:8080/api/intakes?clientId=1
    @PostMapping
    public ResponseEntity<Intake> createIntake(@RequestParam int clientId, @RequestBody Intake newIntake) {
        Client client = clientRepository.findById(clientId).orElse(null);
        if (client == null) {
            return ResponseEntity.notFound().build();
        }
        newIntake.setClient(client);
        newIntake.setStatus("Needs Review");
        Intake savedIntake = intakeRepository.save(newIntake);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedIntake);
    }

    // POST http://localhost:8080/api/intakes/submit
    @PostMapping("/submit")
    @Transactional
    public ResponseEntity<Intake> submitApplication(@Valid @RequestBody IntakeSubmissionDTO form) {
        // The program requires consistent therapy; reject "No" even if the form check is skipped
        Boolean hasTherapist = isYes(form.getHasTherapist());
        if (hasTherapist == null || !hasTherapist) {
            return ResponseEntity.badRequest().build(); 
        }
        // Reuse the user if this email has applied before (clients can reapply)
        User user = userRepository.findByEmail(clean(form.getEmail())).orElse(null);
        if (user == null) {
            user = new User();
            user.setEmail(clean(form.getEmail()));
            user.setRole("CLIENT");
        }
        user.setFirstName(clean(form.getFirstName()));
        user.setLastName(clean(form.getLastName()));
        user = userRepository.save(user);


        Client client = clientRepository.findByUser(user).orElse(null);
        if (client == null) {
            client = new Client();
            client.setUser(user);
        }
        client.setPreferredName(clean(form.getPreferredName()));
        client.setPhone(clean(form.getPhone()));
        client.setAddress(clean(form.getAddress()));
        client.setCity(clean(form.getCity()));
        client.setState(clean(form.getState()));
        client.setZipCode(clean(form.getZipCode()));
        client = clientRepository.save(client);

        // Every submission is a new intake
        Intake intake = new Intake();
        intake.setClient(client);
        intake.setStatus("Needs Review");
        intake.setOwnedDog(isYes(form.getOwnedDog()));
        intake.setDailyCare(clean(form.getDailyCare()));
        intake.setParticipateTraining(isYes(form.getParticipateTraining()));
        intake.setCommitment(isYes(form.getCommitment()));
        intake.setUnderstandingCommitment(clean(form.getUnderstandingCommitment()));
        intake.setHomeCommitment(isYes(form.getHomeCommitment()));
        intake.setDogCare(clean(form.getDogCare()));
        intake.setHouseholdSupport(clean(form.getHouseholdSupport()));
        intake.setRuleFollowing(isYes(form.getRuleFollowing()));
        intake.setBiggestChallenge(clean(form.getBiggestChallenge()));
        intake.setSuccessfulSupport(clean(form.getSuccessfulSupport()));
        intake.setReceiveReady(clean(form.getReceiveReady()));
        intake.setLiveWith(clean(form.getLiveWith()));
        intake.setStableLiving(clean(form.getStableLiving()));
        intake.setEmergencyName(clean(form.getEmergencyName()));
        intake.setEmergencyPhone(clean(form.getEmergencyPhone()));
        intake.setHasTherapist(isYes(form.getHasTherapist()));
        intake.setTherapistName(clean(form.getTherapistName()));
        intake.setTherapistPhone(clean(form.getTherapistPhone()));

        Intake savedIntake = intakeRepository.save(intake);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedIntake);
    }

    private String clean(String text) {
        if (text == null) {
            return null;
        }
        return text.trim();
    }

    private Boolean isYes(String answer) {
        if (answer == null) {
            return null;
        }
        return answer.equalsIgnoreCase("Yes");
    }


    // PUT http://localhost:8080/api/intakes/1
    @PutMapping("/{id}")
    public ResponseEntity<Intake> updateIntakeReview(@PathVariable int id, @RequestBody Intake reviewChanges) {
        Intake intake = intakeRepository.findById(id).orElse(null);
        if (intake == null) {
            return ResponseEntity.notFound().build();
        }
        if (reviewChanges.getStatus() != null) {
            intake.setStatus(reviewChanges.getStatus());
        }
        if (reviewChanges.getAdminNotes() != null) {
            intake.setAdminNotes(reviewChanges.getAdminNotes());
        }
        Intake updatedIntake = intakeRepository.save(intake);
        return ResponseEntity.ok(updatedIntake);
    }


    // DELETE http://localhost:8080/api/intakes/1
    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<Void> deleteIntake(@PathVariable int id) {
        if (!intakeRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        // Delete the letter first; the database won't delete an intake that still has one
        TherapistLetter letter = letterRepository.findByIntakeId(id).orElse(null);
        if (letter != null) {
            letterRepository.delete(letter);
        }
        intakeRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}