// Locates the game editing dialog and form
const editGameDialog = document.getElementById("editGameDialog");
const editGameForm = document.getElementById("editGameForm");
const cancelEditGame = document.getElementById("cancelEditGame");

function addCell(row, value) {

    const cell = document.createElement("td");

    cell.textContent = value ?? "";

    row.appendChild(cell);
}

// Loads existing opponents into the editing dropdown
async function loadEditOpponents(selectedOpponentId) {

    const response = await fetch("/api/opponents");

    if (!response.ok) {
        throw new Error("Unable to load opponents.");
    }

    const opponents = await response.json();

    const opponentSelect = document.getElementById("editOpponent");

    // Clears the dropdown before populating it
    opponentSelect.innerHTML = "";

    for (const opponent of opponents) {

        const option = document.createElement("option");

        option.value = opponent.opponentId;
        option.textContent = opponent.name;

        opponentSelect.appendChild(option);
    }

    // Selects the game's current opponent
    opponentSelect.value = selectedOpponentId;
}

// Opens the editing dialog with existing game data
async function openEditGame(game) {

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
        await loadEditOpponents(game.opponent.opponentId);
    } catch (error) {
        alert("Unable to load opponents.");
        return;
    }

    // Displays the editing dialog
    editGameDialog.showModal();
}

async function deleteGame(gameId) {

    const response = await fetch("/api/games/" + gameId, {
        method: "DELETE"
    });

    if (!response.ok) {
        alert("Unable to delete game.");
        return;
    }

    loadGames();
}

async function loadGames() {

    const response = await fetch("/api/games");

    const games = await response.json();

    console.log(games);

    const tableBody = document.getElementById("gameTableBody");
    tableBody.innerHTML = "";

    for (const game of games) {

        const row = document.createElement("tr");

        addCell(row, game.date);
        addCell(row, game.opponent.name);
        addCell(row, game.result);
        addCell(row, game.venue);
        addCell(row, game.tableSize);
        addCell(row, game.cueWeight);
        addCell(row, game.scratches);
        addCell(row, game.longestRun);
        addCell(row, game.notes);

        const actionCell = document.createElement("td");
        actionCell.className = "action-cell";

        // Creates the edit button
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.type = "button";
        editButton.className = "edit-button";

// Opens the editing dialog for the selected game
        editButton.addEventListener("click", function() {
            openEditGame(game);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.addEventListener("click", function() {
            if (confirm("Are you sure you want to delete this game?")) {
                deleteGame(game.gameId);
            }
        });

        // Adds both action buttons to the table
        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        tableBody.appendChild(row);
    }
}

// Handles submission of the game editing form
editGameForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Retrieves the ID of the game being edited
    const gameId = document.getElementById("editGameId").value;

    // Constructs the updated game object
    const updatedGame = {

        date: document.getElementById("editDate").value,

        opponent: {
            opponentId: Number(
                document.getElementById("editOpponent").value
            )
        },

        result: document.getElementById("editResult").value,

        venue: document.getElementById("editVenue").value,

        tableSize: document.getElementById("editTableSize")
            .valueAsNumber || null,

        cueWeight: document.getElementById("editCueWeight")
            .valueAsNumber || null,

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

        const response = await fetch("/api/games/" + gameId, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(updatedGame)
        });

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

loadGames();