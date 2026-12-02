async function loadGames() {

    const response = await fetch("/api/games");

    const games = await response.json();

    console.log(games);

    const tableBody = document.getElementById("gameTableBody");

    for (const game of games) {

        const row = document.createElement("tr");

        tableBody.appendChild(row);
    }
}

loadGames();