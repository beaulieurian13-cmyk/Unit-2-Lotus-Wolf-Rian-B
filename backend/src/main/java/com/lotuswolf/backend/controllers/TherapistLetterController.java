package com.lotuswolf.backend.controllers;

import com.lotuswolf.backend.models.Intake;
import com.lotuswolf.backend.models.TherapistLetter;
import com.lotuswolf.backend.repositories.IntakeRepository;
import com.lotuswolf.backend.repositories.TherapistLetterRepository;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/api/intakes/{intakeId}/letter")
public class TherapistLetterController {

    private final TherapistLetterRepository letterRepository;
    private final IntakeRepository intakeRepository;

    public TherapistLetterController(TherapistLetterRepository letterRepository, IntakeRepository intakeRepository) {
        this.letterRepository = letterRepository;
        this.intakeRepository = intakeRepository;
    }

    // POST http://localhost:8080/api/intakes/1/letter  (form-data, key "file")
    @PostMapping
    public ResponseEntity<String> uploadLetter(@PathVariable int intakeId,
                                               @RequestParam("file") MultipartFile file) throws IOException {
        Intake intake = intakeRepository.findById(intakeId).orElse(null);
        if (intake == null) {
            return ResponseEntity.notFound().build(); // 404
        }
        if (file.isEmpty() || !"application/pdf".equals(file.getContentType())) {
            return ResponseEntity.badRequest().body("Please upload a PDF file."); // 400
        }

        // Replace the letter if this intake already has one
        TherapistLetter letter = letterRepository.findByIntakeId(intakeId).orElse(null);
        if (letter == null) {
            letter = new TherapistLetter();
            letter.setIntake(intake);
        }
        letter.setFileName(file.getOriginalFilename());
        letter.setContentType(file.getContentType());
        letter.setData(file.getBytes());
        letterRepository.save(letter);

        return ResponseEntity.status(HttpStatus.CREATED).body("Letter uploaded."); // 201
    }

    // GET http://localhost:8080/api/intakes/1/letter  (opens the PDF in the browser)
    @GetMapping
    public ResponseEntity<byte[]> getLetter(@PathVariable int intakeId) {
        TherapistLetter letter = letterRepository.findByIntakeId(intakeId).orElse(null);
        if (letter == null) {
            return ResponseEntity.notFound().build(); // 404
        }
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + letter.getFileName() + "\"")
                .body(letter.getData());
    }
}