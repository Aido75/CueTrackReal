// Locates the practice editing dialog and form
const editPracticeDialog = document.getElementById("editPracticeDialog");
const editPracticeForm = document.getElementById("editPracticeForm");
const cancelEditPractice = document.getElementById("cancelEditPractice");
// Creates a cell for the practice history table
function addCell(row, value) {

    const cell = document.createElement("td");

    cell.textContent = value ?? "";

    row.appendChild(cell);
}

// Opens the editing dialog with existing practice data
function openEditPractice(session) {

    document.getElementById("editPracticeId").value = session.practiceId;
    document.getElementById("editDate").value = session.date;
    document.getElementById("editVenue").value = session.venue ?? "";
    document.getElementById("editTableSize").value = session.tableSize ?? "";
    document.getElementById("editCueWeight").value = session.cueWeight ?? "";
    document.getElementById("editDuration").value = session.duration;
    document.getElementById("editFocus").value = session.focus ?? "";
    document.getElementById("editScratches").value = session.scratches;
    document.getElementById("editLongestRun").value = session.longestRun;
    document.getElementById("editNotes").value = session.notes ?? "";

    // Displays the editing dialog
    editPracticeDialog.showModal();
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
        actionCell.className = "action-cell";

        // Creates the edit button
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.type = "button";
        editButton.className = "edit-button";

        // Opens the editing dialog for the selected session
        editButton.addEventListener("click", function() {
            openEditPractice(session);
        });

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

        // Adds both action buttons to the actions cell
        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        // Adds the actions cell to the row
        row.appendChild(actionCell);

        // Adds the completed row to the table
        tableBody.appendChild(row);
    }
}

// Handles submission of the practice editing form
editPracticeForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Retrieves the ID of the session being edited
    const practiceId = document.getElementById("editPracticeId").value;

    // Constructs the updated practice session
    const updatedSession = {

        date: document.getElementById("editDate").value,

        venue: document.getElementById("editVenue").value,

        tableSize: document.getElementById("editTableSize")
            .valueAsNumber || null,

        cueWeight: document.getElementById("editCueWeight")
            .valueAsNumber || null,

        duration: Number(
            document.getElementById("editDuration").value
        ),

        focus: document.getElementById("editFocus").value,

        scratches: Number(
            document.getElementById("editScratches").value
        ),

        longestRun: Number(
            document.getElementById("editLongestRun").value
        ),

        notes: document.getElementById("editNotes").value
    };

    // Sends a PUT request to update the existing session
    try {

        const response = await fetch("/api/practice/" + practiceId, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(updatedSession)
        });

        if (!response.ok) {
            alert("Unable to update practice session.");
            return;
        }

    } catch (error) {
        alert("Unable to connect to CueTrack.");
        return;
    }

    // Closes the editing dialog
    editPracticeDialog.close();

    // Refreshes the practice history table
    await loadPracticeSessions();
});

    // Closes the editing dialog without saving changes
    cancelEditPractice.addEventListener("click", function() {

    editPracticeDialog.close();
});

// Loads existing practice sessions when the page opens
loadPracticeSessions();