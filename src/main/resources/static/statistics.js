
// Formats decimal statistics for display.
// allows me to reuse the same formatting function
// for percentages, averages, and practice durations.
function formatDecimal(value, suffix = "") {

    // if the backend returns null or undefined,
    // display a dash instead of trying to format nothing.
    if (value == null) {
        return "—";
    }

    // rounds the number to one decimal place and converts it
    // into a string. the optional suffix adds things like % or hrs.
    return value.toFixed(1) + suffix;
}

// Displays a message when a graph has no data.
function displayEmptyGraph(canvasId, message) {

    // Retrieves the canvas associated with my graph.
    const canvas = document.getElementById(canvasId);

    // Hides the empty canvas.
    canvas.hidden = true;

    // Creates a paragraph containing my message.
    const emptyMessage = document.createElement("p");

    emptyMessage.className = "chart-empty";
    emptyMessage.textContent = message;

    // Displays the message in place of my graph.
    canvas.after(emptyMessage);
}

// Retrieves and displays game statistics
async function loadGameStatistics() {

    try {

        // Retrieves calculated statistics from the backend
        // all of the actual statistical calculations are handled
        // by my StatisticsService on the Java side.
        const response = await fetch("/api/statistics/games");

        // Checks whether the request was successful
        // throws an error so we don't try to display invalid data.
        if (!response.ok) {
            throw new Error("Unable to load game statistics.");
        }

        // Converts the JSON response into JavaScript data
        const stats = await response.json();

        // Displays the calculated statistics
        // locates each statistic by its ID in my HTML
        // and replaces the placeholder with the actual value.
        document.getElementById("totalGames").textContent =
            stats.totalGames;

        // formats the win rate with a percentage sign.
        // the backend already calculates it as a percentage.
        document.getElementById("winRate").textContent =
            formatDecimal(stats.winRate, "%");

        document.getElementById("totalWins").textContent =
            stats.wins;

        document.getElementById("totalLosses").textContent =
            stats.losses;

        // uses my formatting function to keep the average
        // from having a ridiculous number of decimal places.
        document.getElementById("averageScratches").textContent =
            formatDecimal(stats.averageScratches);

        // uses a ternary operator to check if any games exist.
        // if they do, display the longest run. otherwise show a dash.
        document.getElementById("longestRun").textContent =
            stats.totalGames > 0 ? stats.longestRun : "—";

        // Checks whether any games have been recorded.
        if (stats.totalGames === 0) {

            displayEmptyGraph(
                "winLossChart",
                "No games recorded yet. Log your first game to get started!"
            );

            return;
        }

        // locates the canvas that I created in my HTML.
        const canvas = document.getElementById("winLossChart");

        // retrieves the win percentage and calculates the loss percentage.
        const winPercentage = stats.winRate ?? 0;
        const lossPercentage = stats.totalGames > 0
            ? 100 - winPercentage : 0;

        // creates a doughnut chart using my recorded wins and losses.
        new Chart(canvas, {

            type: "doughnut",

            data: {
                labels: [
                    "Wins (" + winPercentage.toFixed(1) + "%)",
                    "Losses (" + lossPercentage.toFixed(1) + "%)"
                ],

                datasets: [{
                    data: [stats.wins, stats.losses],
                    backgroundColor: ["#22c55e", "#ef4444"],
                    borderWidth: 0
                }]
            },

            options: {
                plugins: {
                    legend: {
                        labels: {
                            color: "#e5e7eb"
                        }
                    }
                }
            }
        });

    } catch (error) {

        // logs the error in the browser console if something
        // goes wrong while retrieving or displaying the statistics.
        console.error("Unable to load game statistics.", error);
    }
}

// Retrieves and displays practice statistics
async function loadPracticeStatistics() {

    try {

        // Retrieves calculated statistics from the backend
        // same idea as the game statistics, but for practice sessions.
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

        // my practice durations are stored in minutes.
        // divides the total by 60 to display it in hours instead.
        document.getElementById("totalPracticeTime").textContent =
            formatDecimal(stats.totalDuration / 60, " hrs");

        // keeps the average session duration in minutes
        // since individual sessions are usually much shorter.
        document.getElementById("averageDuration").textContent =
            formatDecimal(stats.averageDuration, " min");

        document.getElementById("practiceTotalScratches").textContent =
            stats.totalScratches;

        document.getElementById("practiceAverageScratches").textContent =
            formatDecimal(stats.averageScratches);

        // same ternary operator as before, but checks
        // whether the user has recorded any practice sessions.
        document.getElementById("practiceLongestRun").textContent =
            stats.totalSessions > 0 ? stats.longestRun : "—";

    } catch (error) {

        // gives me some information in the console
        // if the practice statistics fail to load.
        console.error("Unable to load practice statistics.", error);
    }
}

// Retrieves individual games for my performance graphs.
async function loadScratchesChart() {

    try {

        // retrieves all recorded games from the backend.
        const response = await fetch("/api/games");

        if (!response.ok) {
            throw new Error("Unable to load game data.");
        }

        const games = await response.json();

        // Checks whether there are any games available
        // before creating my performance graphs.
        if (games.length === 0) {

            displayEmptyGraph(
                "scratchesChart",
                "Record a game to begin tracking your scratches."
            );

            displayEmptyGraph(
                "longestRunChart",
                "Record a game to begin tracking your longest runs."
            );

            displayEmptyGraph(
                "winRateChart",
                "Record a game to begin tracking your win rate."
            );

            return;
        }

        // sorts games from oldest to newest.
        // uses the game ID to order games played on the same date.
        games.sort((a, b) =>
            a.date.localeCompare(b.date) || a.gameId - b.gameId
        );

        // creates arrays for my three game history graphs.
        const dates = [];
        const scratches = [];
        const longestRuns = [];
        const winRates = [];

        let wins = 0;

        // retrieves information from each game in chronological order.
        for (let i = 0; i < games.length; i++) {

            dates.push(games[i].date);
            scratches.push(games[i].scratches);
            longestRuns.push(games[i].longestRun);

            // keeps track of how many games the player has won so far.
            if (games[i].result === "Win") {
                wins++;
            }

            // i starts at zero, so i + 1 is the number of games played.
            // divides wins by games played and converts it to a percentage.
            winRates.push((wins / (i + 1)) * 100);
        }

        // creates my scratches graph.
        const scratchesCanvas = document.getElementById("scratchesChart");

        new Chart(scratchesCanvas, {

            type: "line",

            data: {
                labels: dates,

                datasets: [{
                    label: "Scratches",
                    data: scratches,
                    borderColor: "#22c55e",
                    backgroundColor: "#22c55e",
                    tension: 0,
                    pointRadius: 4
                }]
            },

            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1,
                            color: "#e5e7eb"
                        }
                    },
                    x: {
                        ticks: {
                            color: "#e5e7eb"
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            color: "#e5e7eb"
                        }
                    }
                }
            }
        });

        // creates my longest run graph.
        const longestRunCanvas = document.getElementById("longestRunChart");

        new Chart(longestRunCanvas, {

            type: "line",

            data: {
                labels: dates,

                datasets: [{
                    label: "Longest Run",
                    data: longestRuns,
                    borderColor: "#38bdf8",
                    backgroundColor: "#38bdf8",
                    tension: 0,
                    pointRadius: 4
                }]
            },

            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1,
                            color: "#e5e7eb"
                        }
                    },
                    x: {
                        ticks: {
                            color: "#e5e7eb"
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            color: "#e5e7eb"
                        }
                    }
                }
            }
        });

        // creates my win rate graph.
        const winRateCanvas = document.getElementById("winRateChart");

        new Chart(winRateCanvas, {

            type: "line",

            data: {
                labels: dates,

                datasets: [{
                    label: "Win Rate",
                    data: winRates,
                    borderColor: "#facc15",
                    backgroundColor: "#facc15",
                    tension: 0,
                    pointRadius: 4
                }]
            },

            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,

                        ticks: {
                            stepSize: 20,
                            color: "#e5e7eb",

                            callback: function(value) {
                                return value + "%";
                            }
                        }
                    },
                    x: {
                        ticks: {
                            color: "#e5e7eb"
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            color: "#e5e7eb"
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return "Win Rate: " +
                                    context.parsed.y.toFixed(1) + "%";
                            }
                        }
                    }
                }
            }
        });

    } catch (error) {

        console.error("Unable to load game graphs.", error);
    }
}

// Retrieves individual practice sessions for my duration graph.
async function loadPracticeDurationChart() {

    try {

        const response = await fetch("/api/practice");

        if (!response.ok) {
            throw new Error("Unable to load practice data.");
        }

        const sessions = await response.json();

        // Checks whether any practice sessions exist.
        if (sessions.length === 0) {

            displayEmptyGraph(
                "practiceDurationChart",
                "Log your first practice session to begin tracking your practice time."
            );

            return;
        }

        // sorts my practice sessions from oldest to newest.
        sessions.sort((a, b) =>
            a.date.localeCompare(b.date) || a.practiceId - b.practiceId
        );

        const dates = [];
        const durations = [];

        // retrieves the date and duration in minutes from each session.
        for (let i = 0; i < sessions.length; i++) {

            dates.push(sessions[i].date);
            durations.push(sessions[i].duration);
        }

        // creates my practice duration (min) graph.
        const practiceDurationCanvas =
            document.getElementById("practiceDurationChart");

        new Chart(practiceDurationCanvas, {

            type: "bar",

            data: {
                labels: dates,

                datasets: [{
                    label: "Practice Duration (min)",
                    data: durations,
                    borderColor: "#a78bfa",
                    backgroundColor: "#a78bfa"
                }]
            },

            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            precision: 0,
                            color: "#e5e7eb"
                        }
                    },
                    x: {
                        ticks: {
                            color: "#e5e7eb"
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            color: "#e5e7eb"
                        }
                    }
                }
            }
        });

    } catch (error) {

        console.error("Unable to load practice duration graph.", error);
    }
}

// locates my metric dropdown and all of my graph containers.
const metricSelect = document.getElementById("metricSelect");
const winLossSection = document.getElementById("winLossSection");
const scratchesSection = document.getElementById("scratchesSection");
const longestRunSection = document.getElementById("longestRunSection");
const winRateSection = document.getElementById("winRateSection");
const practiceDurationSection = document.getElementById("practiceDurationSection");

// displays the graph that the user selected.
function displaySelectedMetric() {

    const selectedMetric = metricSelect.value;

    // hides all graphs before displaying the selected one.
    winLossSection.hidden = true;
    scratchesSection.hidden = true;
    longestRunSection.hidden = true;
    winRateSection.hidden = true;
    practiceDurationSection.hidden = true;

    if (selectedMetric === "winLoss") {

        winLossSection.hidden = false;

    } else if (selectedMetric === "scratches") {

        scratchesSection.hidden = false;

    } else if (selectedMetric === "longestRun") {

        longestRunSection.hidden = false;

    } else if (selectedMetric === "winRate") {

        winRateSection.hidden = false;

    } else if (selectedMetric === "practiceDuration") {

        practiceDurationSection.hidden = false;
    }

    // resizes the selected chart now that its container is visible.
    // checks that the chart has finished loading first.
    if (typeof Chart !== "undefined") {

        const selectedChart = Chart.getChart(selectedMetric + "Chart");

        if (selectedChart) {
            selectedChart.resize();
        }
    }
}

// detects when the user selects a different metric.
metricSelect.addEventListener("change", displaySelectedMetric);

displaySelectedMetric();

// loads all statistics and graphs when the page opens.
loadGameStatistics();
loadPracticeStatistics();
loadScratchesChart();
loadPracticeDurationChart();
