// ---------- ЧАСЫ (analog + raqamli) ----------
const hourHand = document.getElementById('hourHand');
const minuteHand = document.getElementById('minuteHand');
const secondHand = document.getElementById('secondHand');
const digitalHours = document.getElementById('digitalHours');
const digitalMinutes = document.getElementById('digitalMinutes');

function setClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const hourDeg = (hours % 12) * 30 + minutes * 0.5;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const secondDeg = seconds * 6;

  hourHand.style.transform = `rotate(${hourDeg}deg)`;
  minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
  secondHand.style.transform = `rotate(${secondDeg}deg)`;

  digitalHours.textContent = String(hours).padStart(2, '0');
  digitalMinutes.textContent = String(minutes).padStart(2, '0');
}

setInterval(setClock, 1000);
setClock();

// ---------- СЕКУНДОМЕР ----------
const swMain = document.querySelector('.clock__main');
const swCards = swMain.querySelectorAll('.clock__card div');
const stopwatchBtn = document.getElementById('stopwatchBtn');
const statusDot = document.getElementById('statusDot');

let swInterval = null;
let swSeconds = 0;
let swState = 'start'; // 'start' -> 'stop' -> 'clear' -> 'start'

function updateSwCards(h, m, s) {
  swCards[0].textContent = h;
  swCards[1].textContent = m;
  swCards[2].textContent = s;
}

function setStatusDot(state) {
  statusDot.classList.remove('status-dot--running', 'status-dot--stopped');
  if (state === 'running') {
    statusDot.classList.add('status-dot--running');
  } else if (state === 'stopped') {
    statusDot.classList.add('status-dot--stopped');
  }
}

stopwatchBtn.addEventListener('click', () => {
  if (swState === 'start') {
    swInterval = setInterval(() => {
      swSeconds++;
      updateSwCards(
        Math.floor(swSeconds / 3600),
        Math.floor((swSeconds % 3600) / 60),
        swSeconds % 60
      );
    }, 1000);
    stopwatchBtn.textContent = 'STOP';
    swState = 'stop';
    setStatusDot('running');
  } else if (swState === 'stop') {
    clearInterval(swInterval);
    swInterval = null;
    stopwatchBtn.textContent = 'CLEAR';
    swState = 'clear';
    setStatusDot('stopped');
  } else if (swState === 'clear') {
    swSeconds = 0;
    updateSwCards(0, 0, 0);
    stopwatchBtn.textContent = 'START';
    swState = 'start';
    setStatusDot('idle');
  }
});