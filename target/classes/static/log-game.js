async function loadOpponents() {

    const response = await fetch("/api/opponents");

    const opponents = await response.json();

    console.log(opponents);
    const opponentSelect = document.getElementById("opponent");

    for (const opponent of opponents) {

        const option = document.createElement("option");

        option.value = opponent.opponentId;
        option.textContent = opponent.name;

        opponentSelect.appendChild(option);
    }
}

loadOpponents();

const addOpponentButton = document.getElementById("addOpponentButton");

addOpponentButton.addEventListener("click", async function() {

    const name = prompt("Enter opponent name:");

    if (name === null || name.trim() === "") {
        return;
    }

    const response = await fetch("/api/opponents", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name.trim()
        })
    });

    if (!response.ok) {
        alert("Unable to add opponent.");
        return;
    }

    const newOpponent = await response.json();

    const opponentSelect = document.getElementById("opponent");

    const option = document.createElement("option");

    option.value = newOpponent.opponentId;
    option.textContent = newOpponent.name;

    opponentSelect.appendChild(option);

    opponentSelect.value = newOpponent.opponentId;
});
const gameForm = document.getElementById("gameForm");

gameForm.addEventListener("submit", async function(event) {

    event.preventDefault();
    const game = {
        date: document.getElementById("date").value,

        opponent: {
            opponentId: Number(document.getElementById("opponent").value)
        },

        result: document.getElementById("result").value,
        venue: document.getElementById("venue").value,
        tableSize: document.getElementById("tableSize").valueAsNumber || null,
        cueWeight: document.getElementById("cueWeight").valueAsNumber || null,
        scratches: Number(document.getElementById("scratches").value),
        longestRun: Number(document.getElementById("longestRun").value),
        notes: document.getElementById("notes").value
    };
    const response = await fetch("/api/games", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(game)
    });

    if (!response.ok) {
        alert("Unable to save game.");
        return;
    }

    alert("Game saved successfully!");

    gameForm.reset();
});