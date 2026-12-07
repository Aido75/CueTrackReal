function addCell(row, value) {

    const cell = document.createElement("td");

    cell.textContent = value ?? "";

    row.appendChild(cell);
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

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.addEventListener("click", function() {
            if (confirm("Are you sure you want to delete this game?")) {
                deleteGame(game.gameId);
            }
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        tableBody.appendChild(row);
    }
}

loadGames();