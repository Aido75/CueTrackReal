// Retrieves existing opponents from the backend
async function loadOpponents() {

    // Sends a GET request to the opponents API
    const response = await fetch("/api/opponents");

    //Converts the JSON response into JavaScript Data
    const opponents = await response.json();

    // Displays the retrieved opponents in the console
    console.log(opponents);

    // Locates the opponents dropdown in my HTML
    const opponentSelect = document.getElementById("opponent");

    // Loops through each of the retrieved oppoennts
    for (const opponent of opponents) {

        // Creates the new dropdown option
        const option = document.createElement("option");

        // Assigns the opponent ID and Name
        // the name is displayed to the user, but the ID is what actually identifies the opponent.
        option.value = opponent.opponentId;
        option.textContent = opponent.name;

        // Actually adds the name to the dropdown
        opponentSelect.appendChild(option);
    }
}

// loads the opponents once the page opens.
loadOpponents();

// Locates the new opponent button in the html file
const addOpponentButton = document.getElementById("addOpponentButton");

// Handles the creation of a new oppoent when clicked
addOpponentButton.addEventListener("click", async function() {

    // prompts the user to enter the opponents name
    // this lets me add an opponent without leaving the game recording page.
    const name = prompt("Enter opponent name:");

    // stops if the user presses cancel or enters a
    //blank name
    if (name === null || name.trim() === "") {
        return;
    }

    // sends a POST request to create a new opponent
    const response = await fetch("/api/opponents", {
        method: "POST",
        // lets the backend know the request body is JSON data.
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            // removes extra spaces from the beginning and end of the name before saving it.
            name: name.trim()
        })
    });

    console.log("Opponent response status:", response.status);


// checks if the opponent's name is already in the database.
// Java sends back a 409 status code if the name isn't unique.
    if (response.status === 409) {
        console.log("CUSTOM DUPLICATE HANDLER REACHED");
        
        alert("An opponent with this name already exists. " +
            "Please use a last name, initial, or nickname.");
        return;
    }

// shoots out an error if the request failed for another reason
    if (!response.ok) {
        alert("Unable to add opponent.");
        return;
    }

    // converts the JSON into a javascript object
    const newOpponent = await response.json();

    // Locates the opponent dropdown menu
    const opponentSelect = document.getElementById("opponent");

    // Creates the dropdown option for the new opponent
    const option = document.createElement("option");

    // assigns the new opponent ID and name
    // uses the ID returned by the backend after the new opponent was saved.
    option.value = newOpponent.opponentId;
    option.textContent = newOpponent.name;

    // adds the new guy to the dropdown
    opponentSelect.appendChild(option);

    // automatically selects that new guy
    opponentSelect.value = newOpponent.opponentId;
});

// locates the game recording form
const gameForm = document.getElementById("gameForm");

// handles the game form submission
gameForm.addEventListener("submit", async function(event) {

    // prevents the browser's default submission
    // keeps the browser from submitting the form normally and reloading the page.
    // this lets me handle the submission with fetch instead.
    event.preventDefault();

    // constructs a game object using the forms input values
    const game = {
        date: document.getElementById("date").value,

        // associate the game with the selected opponent by ID
        opponent: {
            // the dropdown value is a string, so turn it into a number for the Java model.
            opponentId: Number(document.getElementById("opponent").value)
        },

        result: document.getElementById("result").value,
        venue: document.getElementById("venue").value,

        // retrieve the optinal values or assign them as null
        // empty numeric inputs give NaN. send null for these optional values instead.
        // zero is not a valid table size or cue weight in my form.
        tableSize: document.getElementById("tableSize").valueAsNumber || null,
        cueWeight: document.getElementById("cueWeight").valueAsNumber || null,

        // converts the game statistics into numeric values
        scratches: Number(document.getElementById("scratches").value),
        longestRun: Number(document.getElementById("longestRun").value),


        notes: document.getElementById("notes").value
    };

    // sends a POST request to save the game
    const response = await fetch("/api/games", {
        method: "POST",

        // speficies that the game request contains JSON data
        // lets the backend know the request body is JSON data.
        headers: {
            "Content-Type": "application/json"
        },

        // Converts the game object into a JSON string
        body: JSON.stringify(game)
    });

    // Displays an error if the request doesnt work
    if (!response.ok) {
        alert("Unable to save game.");
        return;
    }

    // yells at the user. letting them know that the game was saved
    alert("Game saved successfully!");

    // rests the form for the next game
    gameForm.reset();
});
