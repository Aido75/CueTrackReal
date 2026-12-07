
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