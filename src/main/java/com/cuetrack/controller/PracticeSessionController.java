package com.cuetrack.controller;

import com.cuetrack.model.PracticeSession;
import com.cuetrack.repository.PracticeSessionRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.transaction.annotation.Transactional;
@RestController
@RequestMapping("/api/practice")
public class PracticeSessionController {

    private final PracticeSessionRepository practiceSessionRepository;

    // Constructor
    public PracticeSessionController(
            PracticeSessionRepository practiceSessionRepository) {
        this.practiceSessionRepository = practiceSessionRepository;
    }

    // Retrieve all practice sessions
    @GetMapping
    public List<PracticeSession> getAllPracticeSessions() {
        return practiceSessionRepository.findAll();
    }

    // Record a new practice session

    @PostMapping
    public PracticeSession addPracticeSession(
            @RequestBody PracticeSession practiceSession) {

        practiceSession.setPracticeId(null);

        return practiceSessionRepository.save(practiceSession);
    }

    // Update an existing practice session
    @PutMapping("/{id}")
    @Transactional
    public PracticeSession updatePracticeSession(
            @PathVariable Integer id,
            @RequestBody PracticeSession updatedSession) {

        // Retrieve the existing practice session
        PracticeSession existingSession =
                practiceSessionRepository.findById(id)
                        .orElseThrow(() -> new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Practice session not found."
                        ));

        // Update the existing practice session's information
        existingSession.setDate(updatedSession.getDate());
        existingSession.setVenue(updatedSession.getVenue());
        existingSession.setTableSize(updatedSession.getTableSize());
        existingSession.setCueWeight(updatedSession.getCueWeight());
        existingSession.setDuration(updatedSession.getDuration());
        existingSession.setFocus(updatedSession.getFocus());
        existingSession.setScratches(updatedSession.getScratches());
        existingSession.setLongestRun(updatedSession.getLongestRun());
        existingSession.setNotes(updatedSession.getNotes());

        // Save and return the updated practice session
        return practiceSessionRepository.save(existingSession);
    }

    // Delete an existing practice session
    @DeleteMapping("/{id}")
    public void deletePracticeSession(@PathVariable Integer id) {

        if (!practiceSessionRepository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Practice session not found."
            );
        }

        practiceSessionRepository.deleteById(id);
    }

}