
// Formats decimal statistics for display.
// same formatting function that I use in statistics.js.
function formatDecimal(value, suffix = "") {

    // displays a dash if the value is null or undefined.
    // useful when the user hasn't recorded any games yet.
    if (value == null) {
        return "—";
    }

    // rounds the value to one decimal place and adds
    // an optional suffix, such as % or hrs.
    return value.toFixed(1) + suffix;
}

// Retrieves and displays the game overview
async function loadGameOverview() {

    try {

        // sends a GET request to my statistics controller.
        // the backend has already calculated these statistics.
        const response = await fetch("/api/statistics/games");

        // throws an error if the request was unsuccessful.
        // this prevents me from trying to display invalid data.
        if (!response.ok) {
            throw new Error("Unable to load game overview.");
        }

        // converts the JSON response into a javascript object.
        const stats = await response.json();

        // finds the total games card in my HTML
        // and replaces its placeholder with the actual value.
        document.getElementById("dashboardTotalGames").textContent =
            stats.totalGames;

        // displays the win rate with one decimal place
        // and a percentage sign using my formatting function.
        document.getElementById("dashboardWinRate").textContent =
            formatDecimal(stats.winRate, "%");

    } catch (error) {

        // lets me know in the browser console if something
        // went wrong while loading the game overview.
        console.error("Unable to load game overview.", error);
    }
}

// Retrieves and displays the practice overview
async function loadPracticeOverview() {

    try {

        // retrieves the calculated practice statistics.
        // same API that I use on my dedicated statistics page.
        const response = await fetch("/api/statistics/practice");

        // checks if the backend successfully handled the request.
        if (!response.ok) {
            throw new Error("Unable to load practice overview.");
        }

        // converts the returned JSON into javascript data.
        const stats = await response.json();

        // displays the total number of recorded practice sessions.
        document.getElementById("dashboardTotalSessions").textContent =
            stats.totalSessions;

        // practice durations are stored in minutes.
        // divides the total by 60 so I can display it in hours.
        // makes a little more sense when looking at overall practice time.
        document.getElementById("dashboardPracticeTime").textContent =
            formatDecimal(stats.totalDuration / 60, " hrs");

    } catch (error) {

        // prints out the error if the practice overview fails to load.
        console.error("Unable to load practice overview.", error);
    }
}

// Loads the performance overview when the homepage opens
// calls both functions so my dashboard displays current statistics
// without the user having to do anything.
loadGameOverview();
loadPracticeOverview();
