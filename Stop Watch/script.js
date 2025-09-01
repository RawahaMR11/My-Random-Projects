
const timeDisplay = document.querySelector('.time');
const msDisplay = document.querySelector('.milliseconds');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');
const startSwitch = startBtn.querySelector('.switch');
const stopSwitch = stopBtn.querySelector('.switch');
const resetSwitch = resetBtn.querySelector('.switch');

let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;

// setting the time format 
function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000));
    
    return {
        minutes: minutes.toString().padStart(2, '0'),
        seconds: seconds.toString().padStart(2, '0'),
        milliseconds: milliseconds.toString().padStart(3, '0')
    };
}

// to update the time at stopwatch center
function updateDisplay() {
    const time = formatTime(elapsedTime);
    timeDisplay.textContent = `${time.minutes}:${time.seconds}:${time.milliseconds.slice(0,2)}`;
    msDisplay.textContent = time.milliseconds;
}

function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    startTime = Date.now() - elapsedTime;
    
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        updateDisplay();
    }, 10);
    
    // adding styling to start btn
    startSwitch.classList.add('active');
    // removing stylin from stop and reset btn
    stopSwitch.classList.remove('active');
    resetSwitch.classList.remove('active');
    
    // adding pulse animation at stopwatch 
    document.querySelector('.display').classList.add('pulse');
}

function stopTimer() {
    if (!isRunning) return;
    
    isRunning = false;
    clearInterval(timerInterval);
    
    // adding styling to stop btn
    stopSwitch.classList.add('active');
    // removing stylin from start and reset btn
    startSwitch.classList.remove('active');
    resetSwitch.classList.remove('active');
    
    // removing the pulse animation at stopwatch
    document.querySelector('.display').classList.remove('pulse');
}

function resetTimer() {
    stopTimer();
    elapsedTime = 0;
    updateDisplay();
    
    // adding styling to reset btn for 0.3sec only and
    resetSwitch.classList.add('active');
    setTimeout(() => resetSwitch.classList.remove('active'), 300);
    // removing stylin from start and stop btn
    startSwitch.classList.remove('active');
    stopSwitch.classList.remove('active');
}



// Event listeners to update the time with clicking btn
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

// to update the time and display it
updateDisplay();

// Add subtle 3D rotation on mouse move
document.addEventListener('mousemove', (e) => {
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    document.querySelector('.stopwatch').style.transform = `translate(-50%, -50%) rotateX(${15 + yAxis}deg) rotateY(${-10 + xAxis}deg)`;
});