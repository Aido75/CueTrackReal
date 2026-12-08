// Formats decimal statistics for display
function formatDecimal(value, suffix = "") {

    if (value == null) {
        return "—";
    }

    return value.toFixed(1) + suffix;
}

// Retrieves and displays the game overview
async function loadGameOverview() {

    try {

        const response = await fetch("/api/statistics/games");

        if (!response.ok) {
            throw new Error("Unable to load game overview.");
        }

        const stats = await response.json();

        document.getElementById("dashboardTotalGames").textContent =
            stats.totalGames;

        document.getElementById("dashboardWinRate").textContent =
            formatDecimal(stats.winRate, "%");

    } catch (error) {
        console.error("Unable to load game overview.", error);
    }
}

// Retrieves and displays the practice overview
async function loadPracticeOverview() {

    try {

        const response = await fetch("/api/statistics/practice");

        if (!response.ok) {
            throw new Error("Unable to load practice overview.");
        }

        const stats = await response.json();

        document.getElementById("dashboardTotalSessions").textContent =
            stats.totalSessions;

        document.getElementById("dashboardPracticeTime").textContent =
            formatDecimal(stats.totalDuration / 60, " hrs");

    } catch (error) {
        console.error("Unable to load practice overview.", error);
    }
}

// Loads the performance overview when the homepage opens
loadGameOverview();
loadPracticeOverview();