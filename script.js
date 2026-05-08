function getTimeUntilMidnight() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight - now;

  const h = Math.floor(diff / 1000 / 60 / 60);
  const m = Math.floor((diff / 1000 / 60) % 60);
  const s = Math.floor((diff / 1000) % 60);

  return [h, m, s]
    .map(n => String(n).padStart(2, '0'))
    .join(':');
}

function updateTimers() {
  const time = getTimeUntilMidnight();
  document.getElementById('timer-physics').textContent = time;
  document.getElementById('timer-chemistry').textContent = time;
  document.getElementById('timer-biology').textContent = time;
}

updateTimers();
setInterval(updateTimers, 1000);
