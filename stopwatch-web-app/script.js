let time = 0;
let timer = null;

function formatTime(t) {
  let hrs = Math.floor(t / 3600);
  let mins = Math.floor((t % 3600) / 60);
  let secs = t % 60;

  return (
    String(hrs).padStart(2, '0') + ":" +
    String(mins).padStart(2, '0') + ":" +
    String(secs).padStart(2, '0')
  );
}

function updateDisplay() {
  document.getElementById("display").innerText = formatTime(time);
}

function start() {
  if (timer !== null) return;
  timer = setInterval(() => {
    time++;
    updateDisplay();
  }, 1000);
}

function pause() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  pause();
  time = 0;
  updateDisplay();
  document.getElementById("laps").innerHTML = "";
}

function lap() {
  let li = document.createElement("li");
  li.innerText = formatTime(time);
  document.getElementById("laps").appendChild(li);
}