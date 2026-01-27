function setAlarm() {
  let alarmValue = document.getElementById("alarmSet").value;
  let alarmNumber = Number(alarmValue);

  let minutes = Math.floor(alarmNumber / 60);
  let seconds = alarmNumber % 60;

  document.getElementById("timeRemaining").innerText =
    `Time Remaining: ${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

  let intervalId = setInterval(() => {
    alarmNumber--;
    let minutes = Math.floor(alarmNumber / 60);
    let seconds = alarmNumber % 60;

    document.getElementById("timeRemaining").innerText =
      `Time Remaining: ${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

    if (alarmNumber === 0) {
      clearInterval(intervalId);
      playAlarm();
    }
  }, 1000);
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
