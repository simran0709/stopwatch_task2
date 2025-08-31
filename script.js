let startTime = 0;
let updatedTime = 0;
let difference = 0;
let timerInterval;
let running = false;
let laps = [];

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('laps');

function updateTime() {
  updatedTime = performance.now() - startTime;
  let time = new Date(updatedTime);
  let minutes = time.getUTCMinutes().toString().padStart(2, '0');
  let seconds = time.getUTCSeconds().toString().padStart(2, '0');
  let milliseconds = Math.floor(time.getUTCMilliseconds() / 10).toString().padStart(2, '0');
  display.textContent = `${minutes}:${seconds}.${milliseconds}`;
}

startBtn.addEventListener('click', () => {
  if (!running) {
    startTime = performance.now() - difference;
    timerInterval = setInterval(updateTime, 10);
    running = true;
  }
});

pauseBtn.addEventListener('click', () => {
  if (running) {
    clearInterval(timerInterval);
    difference = performance.now() - startTime;
    running = false;
  }
});

resetBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  running = false;
  startTime = 0;
  updatedTime = 0;
  difference = 0;
  display.textContent = '00:00.00';
  laps = [];
  lapsList.innerHTML = '';
});

lapBtn.addEventListener('click', () => {
  if (running) {
    let lapTime = display.textContent;
    laps.push(lapTime);
    const li = document.createElement('li');
    li.textContent = `Lap ${laps.length}: ${lapTime}`;
    lapsList.appendChild(li);
  }
});
