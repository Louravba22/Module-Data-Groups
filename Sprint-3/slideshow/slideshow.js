const images = [
  "./assets/cute-cat-a.png",
  "./assets/cute-cat-b.jpg",
  "./assets/cute-cat-c.jpg",
];

// Write your code here

const carouselImg = document.getElementById("carousel-img");
const forwardBtn = document.getElementById("forward-btn");
const backwardBtn = document.getElementById("backward-btn");
const autoForwardBtn = document.getElementById("auto-forward");
const autoBackBtn = document.getElementById("auto-backward");
const stopBtn = document.getElementById("stop");

let currentIndex = 0;
let intervalId = null;

forwardBtn.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % images.length;
  carouselImg.src = images[currentIndex];
});

backwardBtn.addEventListener("click", function () {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  carouselImg.src = images[currentIndex];
});

autoForwardBtn.addEventListener("click", function () {
  autoForwardBtn.disabled = true;
  autoBackBtn.disabled = true;

  intervalId = setInterval(function () {
    currentIndex = (currentIndex + 1) % images.length;
    carouselImg.src = images[currentIndex];
  }, 2000);
});

autoBackBtn.addEventListener("click", function () {
  autoForwardBtn.disabled = true;
  autoBackBtn.disabled = true;

  intervalId = setInterval(function () {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    carouselImg.src = images[currentIndex];
  }, 2000);
});

stopBtn.addEventListener("click", function () {
  clearInterval(intervalId);
  autoForwardBtn.disabled = false;
  autoBackBtn.disabled = false;
});
