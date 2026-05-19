const slides = document.querySelectorAll(".slide");
const next = document.querySelector("#next");
const prev = document.querySelector("#prev");
const section = document.querySelector(".section-slide");

let index = 0;
let interval;

const backgrounds = [
  "url(https://i.pinimg.com/1200x/f3/7a/7b/f37a7bf1c1ed7577271938bdc0e7a01f.jpg)",
  "url(https://i.pinimg.com/1200x/c6/9d/33/c69d33b7b1e86b7fc919c442ac325c34.jpg)",
  "url(https://i.pinimg.com/1200x/26/c4/94/26c494653bac9d467cddfb008442e1fe.jpg)",
  "url(https://i.pinimg.com/1200x/4a/dd/f1/4addf10ac5995190d7b081bbb2caa648.jpg)",
];

slides[index].classList.add("active_slide");
section.style.setProperty("--bg-image", backgrounds[index]);

const showSlide = (newIndex) => {
  slides.forEach((slide) => {
    slide.classList.remove("active_slide", "prev_slide");
  });

  slides[index].classList.add("prev_slide");
  slides[newIndex].classList.add("active_slide");

  section.style.setProperty("--bg-image", backgrounds[newIndex]);

  index = newIndex;
};

const startAutoSlide = () => {
  interval = setInterval(() => {
    let newIndex = index + 1;
    if (newIndex > slides.length - 1) newIndex = 0;
    showSlide(newIndex);
  }, 5000);
};

const resetAutoSlide = () => {
  clearInterval(interval);
  startAutoSlide();
};

next.onclick = () => {
  let newIndex = index + 1;
  if (newIndex > slides.length - 1) newIndex = 0;
  showSlide(newIndex);
  resetAutoSlide();
};

prev.onclick = () => {
  let newIndex = index - 1;
  if (newIndex < 0) newIndex = slides.length - 1;
  showSlide(newIndex);
  resetAutoSlide();
};

startAutoSlide();
