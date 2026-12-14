
// Locates the practice editing dialog and form
const editPracticeDialog = document.getElementById("editPracticeDialog");
const editPracticeForm = document.getElementById("editPracticeForm");
const cancelEditPractice = document.getElementById("cancelEditPractice");

// Creates a cell for the practice history table
// same helper function I use in game-history.js.
// saves me from manually creating every individual cell.
function addCell(row, value) {

    const cell = document.createElement("td");

    // leaves the cell empty if the value is null or undefined.
    // this still allows me to display a value of zero.
    cell.textContent = value ?? "";

    // attaches the new cell to the current row.
    row.appendChild(cell);
}

// Opens the editing dialog with existing practice data
function openEditPractice(session) {

    // stores the practice ID in a hidden input.
    // this is how I know which session to update later.
    document.getElementById("editPracticeId").value = session.practiceId;

    // fills the editing form with the information from
    // the selected practice session.
    // optional values are left blank if they are null.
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

    // includes the practice ID in the URL so my controller
    // knows exactly which session needs to be deleted.
    const response = await fetch("/api/practice/" + practiceId, {
        method: "DELETE"
    });

    // Displays an error if deletion fails
    if (!response.ok) {
        alert("Unable to delete practice session.");
        return;
    }

    // Refreshes the practice history table
    // retrieves the updated list without the deleted session.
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

    // lets me see the retrieved sessions in the browser console.
    console.log(sessions);

    // Locates and clears the practice history table
    const tableBody = document.getElementById("practiceTableBody");

    // clears all the old rows so I don't end up with
    // duplicate sessions every time the table is refreshed.
    tableBody.innerHTML = "";

    // Displays a message if no practice sessions have been recorded.
    if (sessions.length === 0) {

        // Creates a row and cell for my empty history message.
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        // Allows my message to span all ten table columns.
        cell.colSpan = 10;

        cell.className = "empty-history";
        cell.textContent =
            "No practice sessions recorded yet. Log your first session to get started!";

        // Adds my message to the history table.
        row.appendChild(cell);
        tableBody.appendChild(row);

        return;
    }

    // Creates a new row for each practice session
    for (const session of sessions) {

        const row = document.createElement("tr");

        // Populates the row with practice session data
        // these need to be in the same order as my HTML table headings.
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
        // this holds both of my buttons for the current session.
        const actionCell = document.createElement("td");
        actionCell.className = "action-cell";

        // Creates the edit button
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.type = "button";
        editButton.className = "edit-button";

        // Opens the editing dialog for the selected session
        // passes the current session into the editing function.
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

            // makes sure the user actually wants to get rid of this one.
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

    // prevents the browser from submitting the form normally.
    // allows me to handle the update through fetch instead.
    event.preventDefault();

    // Retrieves the ID of the session being edited
    const practiceId = document.getElementById("editPracticeId").value;

    // Constructs the updated practice session
    // takes all of the current values from my editing form
    // and puts them into a JavaScript object.
    const updatedSession = {

        date: document.getElementById("editDate").value,

        venue: document.getElementById("editVenue").value,

        // optional numeric fields. sends null instead of NaN
        // if the user decides to leave these blank.
        tableSize: document.getElementById("editTableSize")
            .valueAsNumber || null,

        cueWeight: document.getElementById("editCueWeight")
            .valueAsNumber || null,

        // converts the duration into a number.
        // duration is still being measured in minutes.
        duration: Number(
            document.getElementById("editDuration").value
        ),

        focus: document.getElementById("editFocus").value,

        // converts the remaining numeric statistics from strings.
        scratches: Number(
            document.getElementById("editScratches").value
        ),

        longestRun: Number(
            document.getElementById("editLongestRun").value
        ),

        notes: document.getElementById("editNotes").value
    };

    // Sends a PUT request to update the existing session
    // unlike POST, I'm modifying a record that already exists.
    try {

        const response = await fetch("/api/practice/" + practiceId, {

            method: "PUT",

            // tells the backend that we're sending JSON data.
            headers: {
                "Content-Type": "application/json"
            },

            // converts my updated session object into a JSON string.
            body: JSON.stringify(updatedSession)
        });

        // stops if the server returns an unsuccessful response.
        // keeps the editing dialog open so the user doesn't lose their changes.
        if (!response.ok) {
            alert("Unable to update practice session.");
            return;
        }

        // catches errors such as being unable to connect to the backend.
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
