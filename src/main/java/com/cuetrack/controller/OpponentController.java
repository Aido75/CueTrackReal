package com.cuetrack.controller;

import com.cuetrack.model.Opponent;
import com.cuetrack.repository.OpponentRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/opponents")
public class OpponentController {

    private final OpponentRepository opponentRepository;

    // Constructor
    public OpponentController(OpponentRepository opponentRepository) {
        this.opponentRepository = opponentRepository;
    }

    // Retrieve all opponents
    @GetMapping
    public List<Opponent> getAllOpponents() {
        return opponentRepository.findAll();
    }

    // Add a new opponent
    @PostMapping
    public Opponent addOpponent(@RequestBody Opponent opponent) {
        if (opponent.getName() == null ||
                opponent.getName().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Opponent name is required."
            );
        }
        opponent.setOpponentId(null);
        return opponentRepository.save(opponent);
    }
}
