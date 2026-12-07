package com.cuetrack.service;

import com.cuetrack.model.Game;
import com.cuetrack.model.PracticeSession;
import com.cuetrack.repository.GameRepository;
import com.cuetrack.repository.PracticeSessionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class StatisticsService {

    private final GameRepository gameRepository;
    private final PracticeSessionRepository practiceSessionRepository;

    // Constructor
    public StatisticsService(
            GameRepository gameRepository,
            PracticeSessionRepository practiceSessionRepository) {

        this.gameRepository = gameRepository;
        this.practiceSessionRepository = practiceSessionRepository;
    }

    // Calculates statistics for recorded games
    public GameStatistics getGameStatistics() {

        List<Game> games = gameRepository.findAll();

        // Initializes statistical variables
        int totalGames = games.size();
        int wins = 0;
        int losses = 0;
        long totalScratches = 0;
        int longestRun = 0;

        // Processes each recorded game
        for (Game game : games) {

            // Counts wins and losses
            if ("Win".equals(game.getResult())) {
                wins++;
            } else if ("Loss".equals(game.getResult())) {
                losses++;
            }

            // Adds scratches to the total
            totalScratches += game.getScratches();

            // Determines the longest recorded run
            if (game.getLongestRun() > longestRun) {
                longestRun = game.getLongestRun();
            }
        }

        // Calculates averages if games exist
        Double winRate = null;
        Double averageScratches = null;

        if (totalGames > 0) {
            winRate = (double) wins / totalGames * 100;
            averageScratches = (double) totalScratches / totalGames;
        }

        // Returns the calculated game statistics
        return new GameStatistics(
                totalGames,
                wins,
                losses,
                winRate,
                totalScratches,
                averageScratches,
                longestRun
        );
    }

    // Calculates statistics for recorded practice sessions
    public PracticeStatistics getPracticeStatistics() {

        List<PracticeSession> sessions =
                practiceSessionRepository.findAll();

        // Initializes statistical variables
        int totalSessions = sessions.size();
        long totalDuration = 0;
        long totalScratches = 0;
        int longestRun = 0;

        // Processes each recorded practice session
        for (PracticeSession session : sessions) {

            // Adds practice duration and scratches to their totals
            totalDuration += session.getDuration();
            totalScratches += session.getScratches();

            // Determines the longest recorded practice run
            if (session.getLongestRun() > longestRun) {
                longestRun = session.getLongestRun();
            }
        }

        // Calculates averages if practice sessions exist
        Double averageDuration = null;
        Double averageScratches = null;

        if (totalSessions > 0) {
            averageDuration = (double) totalDuration / totalSessions;
            averageScratches = (double) totalScratches / totalSessions;
        }

        // Returns the calculated practice statistics
        return new PracticeStatistics(
                totalSessions,
                totalDuration,
                averageDuration,
                totalScratches,
                averageScratches,
                longestRun
        );
    }

    // Holds calculated game statistics
    public record GameStatistics(
            int totalGames,
            int wins,
            int losses,
            Double winRate,
            long totalScratches,
            Double averageScratches,
            int longestRun
    ) {}

    // Holds calculated practice statistics
    public record PracticeStatistics(
            int totalSessions,
            long totalDuration,
            Double averageDuration,
            long totalScratches,
            Double averageScratches,
            int longestRun
    ) {}
}