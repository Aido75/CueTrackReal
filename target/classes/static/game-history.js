function addCell(row, value) {

    const cell = document.createElement("td");

    cell.textContent = value;

    row.appendChild(cell);
}

async function loadGames() {

    const response = await fetch("/api/games");

    const games = await response.json();

    console.log(games);

    const tableBody = document.getElementById("gameTableBody");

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
            console.log(game.gameId);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        tableBody.appendChild(row);
    }
}

loadGames();