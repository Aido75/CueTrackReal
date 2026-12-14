// Locates the game editing dialog and form
const editGameDialog = document.getElementById("editGameDialog");
const editGameForm = document.getElementById("editGameForm");
const cancelEditGame = document.getElementById("cancelEditGame");

// a little helper so I do not have to write the same cell creation code
// for every column in my game history table.
function addCell(row, value) {

    // makes a new HTML table cell that we can fill with data.
    const cell = document.createElement("td");

    // if the value is null or undefined, show an empty cell instead.
    // zero is still a valid value, so we keep that. textContent also treats the value as plain text.
    cell.textContent = value ?? "";

    // actually attaches the new cell to the row we passed into this function.
    row.appendChild(cell);
}

// Loads existing opponents into the editing dropdown
async function loadEditOpponents(selectedOpponentId) {

    // gets the current list of opponents from my opponent controller.
    const response = await fetch("/api/opponents");

    // if the server reports an unsuccessful request, stop before moving on.
    if (!response.ok) {
        throw new Error("Unable to load opponents.");
    }

    // converts the response into a JS array that I can loop through.
    const opponents = await response.json();

    const opponentSelect = document.getElementById("editOpponent");

    // Clears the dropdown before populating it
    opponentSelect.innerHTML = "";

    for (const opponent of opponents) {

        const option = document.createElement("option");

        // the ID is what I send back to Java, but the name is what the user sees.
        option.value = opponent.opponentId;
        option.textContent = opponent.name;

        opponentSelect.appendChild(option);
    }

    // Selects the game's current opponent
    opponentSelect.value = selectedOpponentId;
}

// Opens the editing dialog with existing game data
async function openEditGame(game) {

    // stores the ID in a hidden input so the save button knows which game to update.
    // the rest of these lines fill the form with the existing game data.
    document.getElementById("editGameId").value = game.gameId;
    document.getElementById("editDate").value = game.date;
    document.getElementById("editResult").value = game.result;
    document.getElementById("editVenue").value = game.venue ?? "";
    document.getElementById("editTableSize").value = game.tableSize ?? "";
    document.getElementById("editCueWeight").value = game.cueWeight ?? "";
    document.getElementById("editScratches").value = game.scratches;
    document.getElementById("editLongestRun").value = game.longestRun;
    document.getElementById("editNotes").value = game.notes ?? "";

    // Loads opponents and selects the current one
    try {
        // waits for the opponent dropdown to be populated before showing the dialog.
        await loadEditOpponents(game.opponent.opponentId);
    } catch (error) {
        alert("Unable to load opponents.");
        return;
    }

    // Displays the editing dialog
    editGameDialog.showModal();
}

// deletes one specific game using its database ID in the API URL.
async function deleteGame(gameId) {

    // includes the game ID in the URL so the controller can find the right record.
    const response = await fetch("/api/games/" + gameId, {
        method: "DELETE"
    });

    // if the server reports an unsuccessful request, stop before moving on.
    if (!response.ok) {
        alert("Unable to delete game.");
        return;
    }

    // loads the table from the backend. after a deletion this gets the updated list.
    loadGames();
}

// gets all of the recorded games and builds the table from scratch.
async function loadGames() {

    // GET request to my game controller for all the saved games.
    const response = await fetch("/api/games");

    // reads the JSON response as an array of game objects.
    const games = await response.json();

    // lets me see the actual game data in the browser console for debugging.
    console.log(games);

    // finds the tbody in my HTML, where the rows will actually go.
    const tableBody = document.getElementById("gameTableBody");
    // clears out the old rows so we do not get duplicates when reloading the table.
    tableBody.innerHTML = "";

    // Displays a message if no games have been recorded.
    if (games.length === 0) {

        // Creates a row and cell for my empty history message.
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        // Allows my message to span all ten table columns.
        cell.colSpan = 10;

        cell.className = "empty-history";
        cell.textContent =
            "No games recorded yet. Log your first game to get started!";

        // Adds my message to the history table.
        row.appendChild(cell);
        tableBody.appendChild(row);

        return;
    }

    // loops through all the games returned by the backend, one at a time.
    for (const game of games) {

        // makes an HTML table row for this one record.
        const row = document.createElement("tr");

        // adds the data in the same order as the headings in my HTML table.
        addCell(row, game.date);
        addCell(row, game.opponent.name);
        addCell(row, game.result);
        addCell(row, game.venue);
        addCell(row, game.tableSize);
        addCell(row, game.cueWeight);
        addCell(row, game.scratches);
        addCell(row, game.longestRun);
        addCell(row, game.notes);

        // makes a separate cell to hold my edit and delete buttons.
        const actionCell = document.createElement("td");
        actionCell.className = "action-cell";

        // Creates the edit button
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        // this is a regular button, not a form submission button.
        editButton.type = "button";
        editButton.className = "edit-button";

// Opens the editing dialog for the selected game
        editButton.addEventListener("click", function() {
            openEditGame(game);
        });

        // creates a delete button for this particular game.
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        // waits for a click instead of deleting anything when the table is first built.
        deleteButton.addEventListener("click", function() {
            // only goes through with the deletion if the user confirms it.
            if (confirm("Are you sure you want to delete this game?")) {
                deleteGame(game.gameId);
            }
        });

        // Adds both action buttons to the table
        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        // attaches the completed button cell to the current row.
        row.appendChild(actionCell);

        // puts the finished row into the actual table on the page.
        tableBody.appendChild(row);
    }
}

// Handles submission of the game editing form
editGameForm.addEventListener("submit", async function(event) {

    // keeps the browser from submitting the form normally and reloading the page.
    // this lets me handle the submission with fetch instead.
    event.preventDefault();

    // Retrieves the ID of the game being edited
    const gameId = document.getElementById("editGameId").value;

    // Constructs the updated game object
    const updatedGame = {

        date: document.getElementById("editDate").value,

        // the backend expects an opponent object containing its ID, not just a name.
        opponent: {
            opponentId: Number(
                document.getElementById("editOpponent").value
            )
        },

        result: document.getElementById("editResult").value,

        venue: document.getElementById("editVenue").value,

        // these fields are optional. an empty numeric input gives NaN,
        // so the fallback sends null instead. zero is not allowed by the form.
        tableSize: document.getElementById("editTableSize")
            .valueAsNumber || null,

        cueWeight: document.getElementById("editCueWeight")
            .valueAsNumber || null,

        // input.value gives me a string, so convert these counts into numbers.
        scratches: Number(
            document.getElementById("editScratches").value
        ),

        longestRun: Number(
            document.getElementById("editLongestRun").value
        ),

        notes: document.getElementById("editNotes").value
    };

    // Sends a PUT request to update the existing game
    try {

        // includes the game ID in the URL so the controller can find the right record.
        const response = await fetch("/api/games/" + gameId, {

            method: "PUT",

            // lets the backend know the request body is JSON data.
            headers: {
                "Content-Type": "application/json"
            },

            // turns the updated JS object into JSON for the Java controller to read.
            body: JSON.stringify(updatedGame)
        });

        // if the server reports an unsuccessful request, stop before moving on.
        if (!response.ok) {
            alert("Unable to update game.");
            return;
        }

    } catch (error) {
        alert("Unable to connect to CueTrack.");
        return;
    }

    // Closes the editing dialog
    editGameDialog.close();

    // Refreshes the game history table
    await loadGames();
});

// Closes the editing dialog without saving changes
cancelEditGame.addEventListener("click", function() {

    editGameDialog.close();
});

// loads the table from the backend. after a deletion this gets the updated list.
loadGames();
