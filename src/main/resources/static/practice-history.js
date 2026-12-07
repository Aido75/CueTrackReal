// Creates a cell for the practice history table
function addCell(row, value) {

    const cell = document.createElement("td");

    cell.textContent = value ?? "";

    row.appendChild(cell);
}

// Deletes an existing practice session
async function deletePracticeSession(practiceId) {

    const response = await fetch("/api/practice/" + practiceId, {
        method: "DELETE"
    });

    // Displays an error if deletion fails
    if (!response.ok) {
        alert("Unable to delete practice session.");
        return;
    }

    // Refreshes the practice history table
    await loadPracticeSessions();
}

// Retrieves and displays all recorded practice sessions
async function loadPracticeSessions() {

    // Sends a GET request to the practice API
    const response = await fetch("/api/practice");

    // Checks whether the request was successful
    if (!response.ok) {
        alert("Unable to load practice sessions.");
        return;
    }

    // Converts the JSON response into JavaScript data
    const sessions = await response.json();

    console.log(sessions);

    // Locates and clears the practice history table
    const tableBody = document.getElementById("practiceTableBody");

    tableBody.innerHTML = "";

    // Creates a new row for each practice session
    for (const session of sessions) {

        const row = document.createElement("tr");

        // Populates the row with practice session data
        addCell(row, session.date);
        addCell(row, session.venue);
        addCell(row, session.tableSize);
        addCell(row, session.cueWeight);
        addCell(row, session.duration);
        addCell(row, session.focus);
        addCell(row, session.scratches);
        addCell(row, session.longestRun);
        addCell(row, session.notes);

        // Creates the actions cell
        const actionCell = document.createElement("td");

        // Creates the delete button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.className = "delete-button";

        // Confirms deletion before removing the session
        deleteButton.addEventListener("click", function() {

            if (confirm("Are you sure you want to delete this practice session?")) {
                deletePracticeSession(session.practiceId);
            }
        });

        // Adds the delete button to the actions cell
        actionCell.appendChild(deleteButton);

        // Adds the actions cell to the row
        row.appendChild(actionCell);

        // Adds the completed row to the table
        tableBody.appendChild(row);
    }
}

// Loads existing practice sessions when the page opens
loadPracticeSessions();