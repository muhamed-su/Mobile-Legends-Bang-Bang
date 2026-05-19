const heroPage = document.getElementById("heroPage");
const skinCards = document.querySelectorAll(".skin-card");

skinCards.forEach((card) => {
  card.addEventListener("click", () => {
    skinCards.forEach((item) => item.classList.remove("active"));
    card.classList.add("active");

    const bg = card.getAttribute("data-bg");
    const pos = card.getAttribute("data-position") || "center top";
    const imgSrc = card.querySelector("img").src;

    const testImage = new Image();

    testImage.onload = () => {
      heroPage.style.backgroundImage = `url("${bg}")`;
      heroPage.style.backgroundPosition = pos;
    };

    testImage.onerror = () => {
      heroPage.style.backgroundImage = `url("${imgSrc}")`;
      heroPage.style.backgroundPosition = pos;
    };

    testImage.src = bg;
  });
});

const skillButtons = document.querySelectorAll(".skill-btn");
const skillTitle = document.getElementById("skillTitle");
const skillKey = document.getElementById("skillKey");
const skillDesc = document.getElementById("skillDesc");

skillButtons.forEach((button) => {
  button.addEventListener("click", () => {
    skillButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    skillTitle.textContent = button.getAttribute("data-title");
    skillKey.textContent = button.getAttribute("data-key");
    skillDesc.textContent = button.getAttribute("data-desc");
  });
});
