// Locates the practice recording form
const practiceForm = document.getElementById("practiceForm");

// Handles practice session submission
practiceForm.addEventListener("submit", async function(event) {

    // Prevents the default browser submission
    // lets me handle the form submission myself without reloading the page.
    event.preventDefault();

    // Constructs a practice session using the form data
    // these properties correspond to the fields in my Java PracticeSession model.
    const practiceSession = {

        date: document.getElementById("date").value,

        venue: document.getElementById("venue").value,

        // these two fields are optional.
        // if the numeric input is empty, we send null instead of NaN.
        tableSize: document.getElementById("tableSize")
            .valueAsNumber || null,

        cueWeight: document.getElementById("cueWeight")
            .valueAsNumber || null,

        // converts the duration from a string to a number.
        // all of my practice durations are stored in minutes.
        duration: Number(
            document.getElementById("duration").value
        ),

        focus: document.getElementById("focus").value,

        // converts these statistics into numbers for my Java model.
        scratches: Number(
            document.getElementById("scratches").value
        ),

        longestRun: Number(
            document.getElementById("longestRun").value
        ),

        notes: document.getElementById("notes").value
    };

    // Sends the practice session to the backend
    // POST is used here because we're creating a brand new record.
    const response = await fetch("/api/practice", {

        method: "POST",

        // tells the backend what kind of data we're sending.
        headers: {
            "Content-Type": "application/json"
        },

        // converts my practice session object into a JSON string.
        body: JSON.stringify(practiceSession)
    });

    // Checks whether the session was saved
    // stops the function if the server returns an unsuccessful response.
    // this also keeps the user's information in the form.
    if (!response.ok) {
        alert("Unable to save practice session.");
        return;
    }

    // lets the user know that their practice session was actually saved.
    alert("Practice session saved successfully!");

    // Resets the form for the next session
    practiceForm.reset();
});
