// Formats decimal statistics for display
function formatDecimal(value, suffix = "") {

    if (value == null) {
        return "—";
    }

    return value.toFixed(1) + suffix;
}

// Retrieves and displays game statistics
async function loadGameStatistics() {

    try {

        // Retrieves calculated statistics from the backend
        const response = await fetch("/api/statistics/games");

        // Checks whether the request was successful
        if (!response.ok) {
            throw new Error("Unable to load game statistics.");
        }

        // Converts the JSON response into JavaScript data
        const stats = await response.json();

        // Displays the calculated statistics
        document.getElementById("totalGames").textContent =
            stats.totalGames;

        document.getElementById("winRate").textContent =
            formatDecimal(stats.winRate, "%");

        document.getElementById("totalWins").textContent =
            stats.wins;

        document.getElementById("totalLosses").textContent =
            stats.losses;

        document.getElementById("averageScratches").textContent =
            formatDecimal(stats.averageScratches);

        document.getElementById("longestRun").textContent =
            stats.totalGames > 0 ? stats.longestRun : "—";

    } catch (error) {

        console.error("Unable to load game statistics.", error);
    }
}

// Retrieves and displays practice statistics
async function loadPracticeStatistics() {

    try {

        // Retrieves calculated statistics from the backend
        const response = await fetch("/api/statistics/practice");

        // Checks whether the request was successful
        if (!response.ok) {
            throw new Error("Unable to load practice statistics.");
        }

        // Converts the JSON response into JavaScript data
        const stats = await response.json();

        // Displays the calculated statistics
        document.getElementById("totalSessions").textContent =
            stats.totalSessions;

        document.getElementById("totalPracticeTime").textContent =
            formatDecimal(stats.totalDuration / 60, " hrs");

        document.getElementById("averageDuration").textContent =
            formatDecimal(stats.averageDuration, " min");

        document.getElementById("practiceTotalScratches").textContent =
            stats.totalScratches;

        document.getElementById("practiceAverageScratches").textContent =
            formatDecimal(stats.averageScratches);

        document.getElementById("practiceLongestRun").textContent =
            stats.totalSessions > 0 ? stats.longestRun : "—";

    } catch (error) {

        console.error("Unable to load practice statistics.", error);
    }
}

// Loads statistics when the page opens
loadGameStatistics();
loadPracticeStatistics();