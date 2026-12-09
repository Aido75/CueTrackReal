
package com.cuetrack.service;

import com.cuetrack.model.Game;
import com.cuetrack.model.PracticeSession;
import com.cuetrack.repository.GameRepository;
import com.cuetrack.repository.PracticeSessionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

// this is where all of my actual statistical calculations take place.
// the controller can retrieve these statistics without having
// to worry about how they're calculated.
@Service

// we're only reading information from the database here.
// there's no reason for this service to modify any records.
@Transactional(readOnly = true)
public class StatisticsService {

    // gives me access to both game and practice session data.
    private final GameRepository gameRepository;
    private final PracticeSessionRepository practiceSessionRepository;

    // Constructor
    // Spring provides the repositories that this service needs.
    public StatisticsService(
            GameRepository gameRepository,
            PracticeSessionRepository practiceSessionRepository) {

        this.gameRepository = gameRepository;
        this.practiceSessionRepository = practiceSessionRepository;
    }

    // Calculates statistics for recorded games
    public GameStatistics getGameStatistics() {

        // retrieves all of my recorded games from the database
        // and puts them into a list that I can work with.
        List<Game> games = gameRepository.findAll();

        // Initializes statistical variables
        // the size of the list gives me the total number of games.
        // everything else starts at zero and gets calculated below.
        int totalGames = games.size();
        int wins = 0;
        int losses = 0;
        long totalScratches = 0;
        int longestRun = 0;

        // Processes each recorded game
        // starts at index 0 and goes through the entire list of games.
        // allows me to calculate all of these stats within one loop.
        for (int i = 0; i < games.size(); i++) {

            // retrieves the game at our current index.
            // now I can use its getters to access the game information.
            Game game = games.get(i);

            // Counts wins and losses
            // compares the recorded result with each possible outcome.
            // putting the string first also avoids an exception
            // if the result somehow ends up being null.
            if ("Win".equals(game.getResult())) {
                wins++;
            } else if ("Loss".equals(game.getResult())) {
                losses++;
            }

            // Adds scratches from the current game to the total
            totalScratches += game.getScratches();

            // Determines the longest recorded run
            // if this game's run is greater than the current longest
            // run, it becomes our new record.
            if (game.getLongestRun() > longestRun) {
                longestRun = game.getLongestRun();
            }
        }

        // Calculates averages if games exist
        // using Double instead of double allows these values to be null.
        // a user with no games doesn't really have a win rate yet.
        Double winRate = null;
        Double averageScratches = null;

        // makes sure we actually have some games before dividing.
        // otherwise we'd be trying to divide by zero.
        if (totalGames > 0) {

            // casts wins to a double so Java doesn't perform integer division.
            // multiplying by 100 gives me the actual percentage.
            winRate = (double) wins / totalGames * 100;

            // same idea here. I want the decimal portion of the average.
            averageScratches = (double) totalScratches / totalGames;
        }

        // Returns the calculated game statistics
        // puts all of my calculations into one object that
        // can be returned through the statistics controller.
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

        // same idea as the games above, but we're retrieving
        // all of my recorded practice sessions instead.
        List<PracticeSession> sessions =
                practiceSessionRepository.findAll();

        // Initializes statistical variables
        int totalSessions = sessions.size();

        // using long for these totals gives me more room
        // as the user records more and more practice sessions.
        long totalDuration = 0;
        long totalScratches = 0;
        int longestRun = 0;

        // Processes each recorded practice session
        // loops through the list of practice sessions in the same
        // way that I went through the list of games above.
        for (int i = 0; i < sessions.size(); i++) {

            // retrieves the practice session at the current index.
            PracticeSession session = sessions.get(i);

            // Adds practice duration and scratches to their totals
            // all of my practice durations are measured in minutes.
            totalDuration += session.getDuration();
            totalScratches += session.getScratches();

            // Determines the longest recorded practice run
            // this is separate from the user's longest competitive run.
            if (session.getLongestRun() > longestRun) {
                longestRun = session.getLongestRun();
            }
        }

        // Calculates averages if practice sessions exist
        // keeps these values null until there is actually
        // some practice data to calculate an average from.
        Double averageDuration = null;
        Double averageScratches = null;

        // avoids dividing by zero if there are no sessions.
        if (totalSessions > 0) {

            // casts the totals to doubles so we get
            // decimal averages instead of truncated integers.
            averageDuration = (double) totalDuration / totalSessions;
            averageScratches = (double) totalScratches / totalSessions;
        }

        // Returns the calculated practice statistics
        // packages everything together for my statistics controller.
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
    // a record is useful here because I just need an object
    // to hold and return these values.
    // Java generates the constructor and accessor methods for me.
    // this isn't an entity and doesn't have its own database table.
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
    // these names also correspond to the properties that
    // my JavaScript reads from the JSON response.
    public record PracticeStatistics(
            int totalSessions,
            long totalDuration,
            Double averageDuration,
            long totalScratches,
            Double averageScratches,
            int longestRun
    ) {}
}
