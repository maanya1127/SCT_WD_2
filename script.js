let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCounter = 0;
let lastLapTime = 0;

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPauseBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapsList = document.getElementById("lapsList");

// Format milliseconds into HH:MM:SS.MS
function formatTime(ms) {
    const totalCentiseconds = Math.floor(ms / 10);
    const centiseconds = totalCentiseconds % 100;
    const totalSeconds = Math.floor(totalCentiseconds / 100);
    const seconds = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const minutes = totalMinutes % 60;
    const hours = Math.floor(totalMinutes / 60);

    const pad = (num) => String(num).padStart(2, "0");
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`;
}

// Start or Pause the stopwatch
function toggleStartPause() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            display.textContent = formatTime(elapsedTime);
        }, 10);

        isRunning = true;
        startPauseBtn.textContent = "Pause";
        startPauseBtn.classList.remove("start");
        startPauseBtn.classList.add("pause");
        lapBtn.disabled = false;
        resetBtn.disabled = false;
    } else {
        clearInterval(timerInterval);
        isRunning = false;
        startPauseBtn.textContent = "Resume";
        startPauseBtn.classList.remove("pause");
        startPauseBtn.classList.add("start");
        lapBtn.disabled = true;
    }
}

// Record a lap time
function recordLap() {
    if (!isRunning) return;

    lapCounter++;
    const lapSplit = elapsedTime - lastLapTime;
    lastLapTime = elapsedTime;

    const li = document.createElement("li");
    li.innerHTML = `
    <span class="lap-num">Lap ${lapCounter}</span>
    <span class="lap-diff">+${formatTime(lapSplit)}</span>
    <span>${formatTime(elapsedTime)}</span>
  `;

    // Insert newest lap at the top
    lapsList.prepend(li);
}

// Reset everything to 0
function resetStopwatch() {
    clearInterval(timerInterval);
    isRunning = false;
    elapsedTime = 0;
    lastLapTime = 0;
    lapCounter = 0;

    display.textContent = "00:00:00.00";
    startPauseBtn.textContent = "Start";
    startPauseBtn.classList.remove("pause");
    startPauseBtn.classList.add("start");

    lapBtn.disabled = true;
    resetBtn.disabled = true;
    lapsList.innerHTML = "";
}

startPauseBtn.addEventListener("click", toggleStartPause);
lapBtn.addEventListener("click", recordLap);
resetBtn.addEventListener("click", resetStopwatch);