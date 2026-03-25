import '../css/style.css'
//AU-8 CEREN ERKEK START
const targetDate = new Date("2025-10-10T00:00:00").getTime();

function timerFunction() {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
    return;
  }

  const days = Math.floor(diff / (24 * 60 * 60 * 1000));
  const hours = Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  const minutes = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));
  const seconds = Math.floor((diff % (60 * 1000)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

setInterval(timerFunction, 1000);

const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const mainSlide = document.querySelector(".main-slide img");
const sideSlides = document.querySelectorAll(".side-slides img");

let images = [
  "public/images/dealSectionImages/firstImage.png",
  "public/images/dealSectionImages/secondImage.png",
  "public/images/dealSectionImages/thirdImage.png"
];

let currentIndex = 0;

function updateSlider() {
  mainSlide.src = images[currentIndex];

  let sideIndex1 = (currentIndex + 1) % images.length;
  let sideIndex2 = (currentIndex + 2) % images.length;

  sideSlides[0].src = images[sideIndex1];
  sideSlides[1].src = images[sideIndex2];
}

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateSlider();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateSlider();
});

updateSlider();


const dots = document.querySelectorAll(".dot");


function updateDots(index) {
  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % dots.length;
  updateDots(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + dots.length) % dots.length;
  updateDots(currentIndex);
});

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    currentIndex = i;
    updateDots(currentIndex);
  });
});


updateDots(currentIndex);

//AU-8 CEREN ERKEK END
