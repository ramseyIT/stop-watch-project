// Variable to hold the interval state
let startTime;
let elapsedTime = 0;
let timerInterval;

// DOM Elements
const minDisplay = document.getElementById('min');
const secDisplay = document.getElementById('sec');
const msDisplay = document.getElementById('ms');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

// Helper function to format numbers with a space (e.g., "0 5")
function formatDisplay(number) {
    let formatted = number.toString().padStart(2, '0');
    return formatted.split('').join(' ');
}

// MAIN FUNCTIONS
function startTimer() {
    startTime = Date.now() - elapsedTime;
    
    timerInterval = setInterval(function update() {
        elapsedTime = Date.now() - startTime;

        // Math for Minutes, Seconds, and Milliseconds
        let m = Math.floor((elapsedTime / 1000 / 60) % 60);
        let s = Math.floor((elapsedTime / 1000) % 60);
        let ms = Math.floor((elapsedTime % 1000) / 10);

        // Updating the DOM
        minDisplay.textContent = formatDisplay(m);
        secDisplay.textContent = formatDisplay(s);
        msDisplay.textContent = formatDisplay(ms);
    }, 10);

    startBtn.disabled = true; // Prevent double starting
}

function stopTimer() {
    clearInterval(timerInterval);
    startBtn.disabled = false;
}

function resetTimer() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    minDisplay.textContent = "0 0";
    secDisplay.textContent = "0 0";
    msDisplay.textContent = "0 0";
    startBtn.disabled = false;
}

// Event Listeners (Connecting buttons to functions)
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);