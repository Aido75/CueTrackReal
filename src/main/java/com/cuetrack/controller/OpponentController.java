package com.cuetrack.controller;

import com.cuetrack.model.Opponent;
import com.cuetrack.repository.OpponentRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.dao.DataIntegrityViolationException;
import java.sql.SQLException;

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

        // makes sure that the user actually entered a name.
        if (opponent.getName() == null ||
                opponent.getName().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Opponent name is required."
            );
        }

        // removes unnecessary spaces from the beginning
        // and end of the opponent's name.
        opponent.setName(opponent.getName().strip());

        opponent.setOpponentId(null);

        try {

            // attempts to save the opponent to the database.
            return opponentRepository.saveAndFlush(opponent);

        } catch (DataIntegrityViolationException e) {

            // retrieves the underlying cause of the exception.
            Throwable cause = e.getMostSpecificCause();

            // makes sure that the exception came from SQL.
            if (cause instanceof SQLException) {

                SQLException sqlError = (SQLException) cause;

                // MySQL uses error code 1062 for duplicate entries.
                if (sqlError.getErrorCode() == 1062) {

                    throw new ResponseStatusException(
                            HttpStatus.CONFLICT,
                            "An opponent with this name already exists."
                    );
                }
            }

            // if something else went wrong, throw the original exception.
            throw e;
        }
    }
}
