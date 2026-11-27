// Randomize the float timing of each chip so they never move in sync
document.querySelectorAll(".chip").forEach((chip) => {
  const duration = (4 + Math.random() * 3).toFixed(2); // 4s to 7s
  const delay = (Math.random() * -4).toFixed(2);       // negative = starts mid-cycle
  chip.style.setProperty("--dur", duration + "s");
  chip.style.setProperty("--delay", delay + "s");
});