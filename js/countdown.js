const WEDDING_DATE = new Date('2022-08-13T15:00:00').getTime();

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

let intervalId = null;

function computeElapsed() {
  const now = Date.now();
  const diff = now - WEDDING_DATE;

  // Compute full years by comparing calendar dates
  const weddingDate = new Date(WEDDING_DATE);
  const nowDate = new Date(now);
  let years = nowDate.getFullYear() - weddingDate.getFullYear();
  const anniversary = new Date(weddingDate);
  anniversary.setFullYear(nowDate.getFullYear());
  if (nowDate < anniversary) years--;

  // Remaining time after subtracting full years
  const lastAnniversary = new Date(weddingDate);
  lastAnniversary.setFullYear(weddingDate.getFullYear() + years);
  const remaining = now - lastAnniversary.getTime();

  const days = Math.floor(remaining / DAY);
  const hours = Math.floor((remaining % DAY) / HOUR);
  const minutes = Math.floor((remaining % HOUR) / MINUTE);
  const seconds = Math.floor((remaining % MINUTE) / SECOND);

  return { years, days, hours, minutes, seconds };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

function updateDisplay() {
  const { years, days, hours, minutes, seconds } = computeElapsed();

  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setVal('count-years', years);
  setVal('count-days', days);
  setVal('count-hours', pad(hours));
  setVal('count-minutes', pad(minutes));
  setVal('count-seconds', pad(seconds));
}

export function initCountdown() {
  updateDisplay();
  intervalId = setInterval(updateDisplay, SECOND);
}

export function destroyCountdown() {
  if (intervalId) clearInterval(intervalId);
}
