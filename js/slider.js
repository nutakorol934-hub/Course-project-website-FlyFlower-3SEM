const frame = document.querySelector(".slider__frame");
const image = frame.querySelector(".slider__image");
const quotes = document.querySelectorAll(".slider__quote");

const slides = [
  [image.getAttribute("src"), image.alt, quotes[0].textContent, quotes[1].textContent],
  ["images/bouquet.png", "Букет “Облако роз”", "Нежность в каждом лепестке.", "Дарите эмоции тем, кто вам дорог."],
];

let currentSlide = 0;
let touchStart;

function switchSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  const [src, alt, left, right] = slides[currentSlide];
  image.src = src;
  image.alt = alt;
  quotes[0].textContent = left;
  quotes[1].textContent = right;
}

document.querySelectorAll(".slider__arrow").forEach(arrow => {
  arrow.onclick = switchSlide;
});

frame.ontouchstart = event => {
  touchStart = event.touches.length === 1 ? event.touches[0] : null;
};

frame.ontouchend = event => {
  if (!touchStart) return;

  const touch = event.changedTouches[0];
  const x = Math.abs(touch.clientX - touchStart.clientX);
  const y = Math.abs(touch.clientY - touchStart.clientY);
  touchStart = null;

  if (x >= 45 && x > y) switchSlide();
};

frame.ontouchcancel = () => { touchStart = null; };