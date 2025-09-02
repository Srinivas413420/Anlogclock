function updateClock() {
  const now = new Date();
  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours();

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = ((hours % 12) + minutes / 60) * 30;

  document.getElementById("second").style.transform = `translate(-50%, 0) rotate(${secondDeg}deg)`;
  document.getElementById("minute").style.transform = `translate(-50%, 0) rotate(${minuteDeg}deg)`;
  document.getElementById("hour").style.transform = `translate(-50%, 0) rotate(${hourDeg}deg)`;

  const pad = (n) => n.toString().padStart(2, '0');
  document.getElementById("digital").textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

// Theme toggle
document.getElementById("toggleTheme").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

// Start clock
setInterval(updateClock, 1000);
updateClock(); // Initial call
