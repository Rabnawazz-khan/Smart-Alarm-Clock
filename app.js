const timeDisplay = document.getElementById("time");
const hoursSelect = document.getElementById("hours");
const minutesSelect = document.getElementById("minutes");
const ampmSelect = document.getElementById("ampm");
const setAlarmBtn = document.getElementById("setAlarmBtn");
const alarmsList = document.getElementById("alarmsList");
const alarmSound = document.getElementById("alarmSound");

let alarms = JSON.parse(localStorage.getItem("alarms")) || [];

for (let i = 1; i <= 12; i++) hoursSelect.innerHTML += `<option>${i}</option>`;
for (let i = 0; i < 60; i++) minutesSelect.innerHTML += `<option>${i.toString().padStart(2, "0")}</option>`;

function updateTime() {
  let date = new Date();
  let h = date.getHours();
  let m = date.getMinutes();
  let s = date.getSeconds();
  let ampm = h >= 12 ? "PM" : "AM";

  h = h % 12 || 12;
  m = m.toString().padStart(2, "0");
  s = s.toString().padStart(2, "0");

  let currentTime = `${h}:${m}:${s} ${ampm}`;
  timeDisplay.textContent = currentTime;

  checkAlarms(currentTime);
}
setInterval(updateTime, 1000);

setAlarmBtn.addEventListener("click", () => {
  let h = hoursSelect.value;
  let m = minutesSelect.value;
  let ap = ampmSelect.value;

  let alarmTime = `${h}:${m}:00 ${ap}`;
  alarms.push(alarmTime);

  saveAlarms();
  showAlarms();
});

function checkAlarms(currentTime) {
  if (alarms.includes(currentTime)) {
    alarmSound.play();
    alert("⏰ Alarm ringing!");
  }
}

function showAlarms() {
  alarmsList.innerHTML = "";

  alarms.forEach((alarm, i) => {
    alarmsList.innerHTML += `
      <li>
        ${alarm}
        <button class="deleteBtn" onclick="deleteAlarm(${i})">Delete</button>
      </li>
    `;
  });
}

function deleteAlarm(i) {
  alarms.splice(i, 1);
  saveAlarms();
  showAlarms();
}

function saveAlarms() {
  localStorage.setItem("alarms", JSON.stringify(alarms));
}

const quotes = [
  "Wake up and conquer the day!",
  "Discipline is choosing what you want most.",
  "One small positive thought can change your whole day.",
  "Every morning is a new beginning.",
  "Dream big. Start small. Act now."
];

document.getElementById("quote").textContent =
  quotes[Math.floor(Math.random() * quotes.length)];

showAlarms();
