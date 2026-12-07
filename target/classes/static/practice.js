// Creates a cell for the practice history table
function addCell(row, value) {

    const cell = document.createElement("td");

    cell.textContent = value ?? "";

    row.appendChild(cell);
}

// Deletes an existing practice session
async function deletePracticeSession(practiceId) {

    const response = await fetch(
        "/api/practice/" + practiceId, {
            method: "DELETE"
        }
    );

    if (!response.ok) {
        alert("Unable to delete practice session.");
        return;
    }

    // Refreshes the practice history
    await loadPracticeSessions();
}

// Retrieves and displays all recorded practice sessions
async function loadPracticeSessions() {

    // Retrieves practice data from the backend
    const response = await fetch("/api/practice");

    if (!response.ok) {
        alert("Unable to load practice sessions.");
        return;
    }

    const sessions = await response.json();

    // Locates and clears the practice history table
    const tableBody = document.getElementById(
        "practiceTableBody"
    );

    tableBody.innerHTML = "";

    // Creates a new row for each practice session
    for (const session of sessions) {

        const row = document.createElement("tr");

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

        // Confirms deletion before removing the session
        deleteButton.addEventListener("click", function() {

            if (confirm("Delete this practice session?")) {
                deletePracticeSession(session.practiceId);
            }
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        // Adds the completed row to the table
        tableBody.appendChild(row);
    }
}

// Locates the practice recording form
const practiceForm = document.getElementById("practiceForm");

// Handles practice session submission
practiceForm.addEventListener("submit", async function(event) {

    // Prevents the default browser submission
    event.preventDefault();

    // Constructs a practice session using the form data
    const practiceSession = {

        date: document.getElementById("date").value,

        venue: document.getElementById("venue").value,

        tableSize: document.getElementById("tableSize")
            .valueAsNumber || null,

        cueWeight: document.getElementById("cueWeight")
            .valueAsNumber || null,

        duration: Number(
            document.getElementById("duration").value
        ),

        focus: document.getElementById("focus").value,

        scratches: Number(
            document.getElementById("scratches").value
        ),

        longestRun: Number(
            document.getElementById("longestRun").value
        ),

        notes: document.getElementById("notes").value
    };

    // Sends the practice session to the backend
    const response = await fetch("/api/practice", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(practiceSession)
    });

    // Checks whether the session was saved
    if (!response.ok) {
        alert("Unable to save practice session.");
        return;
    }

    alert("Practice session saved successfully!");

    // Resets the form for the next session
    practiceForm.reset();
});