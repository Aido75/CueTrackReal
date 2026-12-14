
// Retrieves the elements that I need to control
// the movement of my cue stick and ball.
const tableStage = document.querySelector(".table-stage");
const cueBall = document.getElementById("cueBall");
const cuePivot = document.getElementById("cuePivot");
const cueStick = document.getElementById("cueStick");

// Retrieves all of my pockets that contain navigation links.
// This excludes the decorative pocket.
const navigationPockets = document.querySelectorAll("a.pool-pocket");

// Keeps track of whether a shot is currently taking place.
let shotInProgress = false;


// Determines the direction that my cue should aim.
function aimCueAt(targetX, targetY) {

    // Retrieves the position and dimensions of my cue ball
    // relative to the browser's viewport.
    const ballRect = cueBall.getBoundingClientRect();

    // Calculates the exact center of my cue ball.
    const ballX = ballRect.left + ballRect.width / 2;
    const ballY = ballRect.top + ballRect.height / 2;

    // Calculates the horizontal and vertical displacement
    // between the ball and my intended target.
    const deltaX = targetX - ballX;
    const deltaY = targetY - ballY;

    // Avoids changing the direction of my cue when
    // the target is directly over the center of the ball.
    if (Math.hypot(deltaX, deltaY) < 1) {
        return;
    }

    // Uses inverse trigonometry to determine the aiming angle.
    const angle = Math.atan2(deltaY, deltaX);

    // Converts radians into degrees for my CSS rotation.
    const degrees = angle * (180 / Math.PI);

    // Rotates my cue around the center of the ball.
    cuePivot.style.transform = "rotate(" + degrees + "deg)";
}


// Allows my cue to follow the movement of the mouse.
function aimCue(event) {

    // Prevents the user from changing the direction
    // of the cue while a shot is taking place.
    if (shotInProgress) {
        return;
    }

    // Uses the current mouse coordinates as my target.
    aimCueAt(event.clientX, event.clientY);
}


// Animates the movement of my cue during a shot.
async function strikeCue() {

    // Creates the three stages of my striking animation.
    // The cue starts at rest, pulls backwards,
    // and then moves forward to strike the ball.
    const animation = cueStick.animate([

        {
            transform: "translate(0%, -50%)",
            offset: 0,
            easing: "ease-out"
        },

        {
            transform: "translate(-12%, -50%)",
            offset: 0.65,
            easing: "ease-in"
        },

        {
            transform: "translate(3.25%, -50%)",
            offset: 1
        }

    ], {
        duration: 550
    });

    // Waits for my cue to finish its striking animation
    // before continuing with the rest of the shot.
    await animation.finished;
}


// Moves my cue ball from its starting position
// toward the center of the selected pocket.
function rollCueBall(targetX, targetY) {

    // Retrieves the current position of my cue ball.
    const ballRect = cueBall.getBoundingClientRect();

    // Calculates the starting coordinates of the ball.
    const startX = ballRect.left + ballRect.width / 2;
    const startY = ballRect.top + ballRect.height / 2;

    // Calculates the total displacement needed
    // to reach the center of my selected pocket.
    const deltaX = targetX - startX;
    const deltaY = targetY - startY;

    // Determines how long my ball animation will last.
    const duration = 700;

    // Stores the time at which my animation begins.
    let startTime = null;

    // Allows me to wait for the entire ball animation
    // to finish before opening another webpage.
    return new Promise(function(resolve) {

        // Calculates and displays each frame of my animation.
        function animateBall(currentTime) {

            // Records the starting time on the first frame.
            if (startTime === null) {
                startTime = currentTime;
            }

            // Calculates how much time has passed.
            const elapsed = currentTime - startTime;

            // Converts the elapsed time into a value
            // between 0 and 1.
            const progress = Math.min(elapsed / duration, 1);

            // Applies quadratic easing so my ball moves
            // quickly at first and gradually slows down.
            const easedProgress =
                1 - Math.pow(1 - progress, 2);

            // Uses linear interpolation to calculate
            // the ball's displacement for this frame.
            const moveX = deltaX * easedProgress;
            const moveY = deltaY * easedProgress;

            // Shrinks the ball as it approaches the pocket,
            // creating the illusion that it falls inside.
            let scale = 1;

            if (progress > 0.85) {
                scale = (1 - progress) / 0.15;
            }

            // Updates my ball's position and size.
            // Preserves the original centering transformation.
            cueBall.style.transform =
                "translate(-50%, -50%) " +
                "translate(" + moveX + "px, " + moveY + "px) " +
                "scale(" + scale + ")";

            // Requests another animation frame if
            // my ball hasn't reached its destination.
            if (progress < 1) {
                requestAnimationFrame(animateBall);
            } else {

                // Indicates that my animation is complete.
                resolve();
            }
        }

        // Starts the ball animation.
        requestAnimationFrame(animateBall);
    });
}

// Handles the selection of one of my navigation pockets.
async function shootCue(event) {

    // Preserves normal browser shortcuts such as
    // Ctrl-clicking a link to open another tab.
    if (event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey) {
        return;
    }

    // Prevents another shot from starting.
    if (shotInProgress) {
        event.preventDefault();
        return;
    }

    // Allows normal navigation for users who prefer
    // reduced motion in their browser or operating system.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // Prevents the pocket from immediately opening its webpage.
    event.preventDefault();

    shotInProgress = true;

    // Retrieves the pocket that the user selected.
    const pocket = event.currentTarget;

    // Retrieves the position and dimensions of the pocket.
    const pocketRect = pocket.getBoundingClientRect();

    // Calculates the exact center of my selected pocket.
    const pocketX = pocketRect.left + pocketRect.width / 2;
    const pocketY = pocketRect.top + pocketRect.height / 2;

    // Aims directly at the center of the pocket.
    aimCueAt(pocketX, pocketY);

    // Strikes my cue ball and waits for it
// to finish rolling into the selected pocket.
    try {
        await strikeCue();
        await rollCueBall(pocketX, pocketY);
    } catch (error) {
        console.error("Unable to animate shot.", error);
    }

    // Allows normal interaction again.
    shotInProgress = false;

    // Opens the webpage associated with my selected pocket.
    window.location.assign(pocket.href);
}

// Tracks my mouse throughout the entire webpage.
// Prevents my cue from getting stuck when the mouse
// moves outside of the pool table container.
document.addEventListener("pointermove", aimCue);


// Adds a click event listener to each navigation pocket.
for (let i = 0; i < navigationPockets.length; i++) {

    navigationPockets[i].addEventListener("click", shootCue);
}


// Resets my pool table to its original state.
// Useful when returning to the homepage after a shot.
function resetTable() {

    // Allows the user to perform another shot.
    shotInProgress = false;

    // Removes the previous ball transformation.
    // This restores its original position and size
    // using the properties defined in my stylesheet.
    cueBall.style.transform = "";

    // Restores the original rotation of my cue.
    cuePivot.style.transform = "";

    // Restores the resting position of my cue stick.
    cueStick.style.transform = "";
}


// Resets my table whenever the homepage is displayed.
// Unlike the load event, pageshow also runs when
// the browser restores a page using the back button.
window.addEventListener("pageshow", resetTable);


// Donkey Kong Easter Egg

// Retrieves the elements associated with my secret pocket.
const secretPocket = document.getElementById("secretPocket");
const kongDialog = document.getElementById("kongDialog");
const closeKong = document.getElementById("closeKong");
const kongSound = document.getElementById("kongSound");


// Performs a normal billiards shot into my secret pocket.
// Instead of navigating to another webpage,
// the user is greeted by Donkey Kong.
async function shootSecretPocket() {

    // Prevents multiple shots from taking place at once.
    if (shotInProgress) {
        return;
    }

    shotInProgress = true;

    // Retrieves the position of my secret pocket.
    const pocketRect = secretPocket.getBoundingClientRect();

    // Calculates the center of my secret pocket.
    const pocketX = pocketRect.left + pocketRect.width / 2;
    const pocketY = pocketRect.top + pocketRect.height / 2;

    // Aims my cue directly at the secret pocket.
    aimCueAt(pocketX, pocketY);

    try {

        // Respects the user's reduced motion preference.
        if (!window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {

            // Reuses my existing billiards animations.
            await strikeCue();
            await rollCueBall(pocketX, pocketY);
        }

    } catch (error) {

        console.error("Unable to animate secret shot.", error);
    }

    // Unleashes Donkey Kong upon the unsuspecting user.
    kongDialog.showModal();

    // Returns my sound effect to its starting position.
    kongSound.currentTime = 0;

    // Prevents my professor from going deaf.
    kongSound.volume = 0.5;

    // Plays my monkey noises.
    kongSound.play().catch(function(error) {

        console.error("Unable to play monkey noises.", error);
    });
}


// Activates my easter egg when the secret pocket is selected.
secretPocket.addEventListener("click", shootSecretPocket);


// Allows the user to escape from Donkey Kong.
closeKong.addEventListener("click", function() {

    kongDialog.close();
});


// Stops the monkey noises and resets my pool table.
// Also works when the user dismisses Donkey Kong
// using the Escape key.
kongDialog.addEventListener("close", function() {

    kongSound.pause();
    kongSound.currentTime = 0;

    resetTable();
});

