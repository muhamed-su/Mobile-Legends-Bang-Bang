const buttonsColor = document.querySelectorAll(".btn-color");
const javaScript = document.querySelector("#js-color");

const generateRandomColor = () => {
  const hexCodes = "0123456789ABCDEF";
  let color = "";
  for (let i = 0; i < 6; i++) {
    color += hexCodes[Math.floor(Math.random() * hexCodes.length)];
  }
  return "#" + color;
};

const setRandomColors = () => {
  buttonsColor.forEach((buttonColor) => {
    buttonColor.innerHTML = generateRandomColor();
    buttonColor.onclick = (event) => {
      javaScript.style.color = event.target.innerHTML;
    };
  });
};

window.onload = () => setRandomColors();
window.onkeydown = (event) => {
  if (event.code.toLowerCase() === "space") {
    event.preventDefault();
    setRandomColors();
  }
};

const playNowButton = document.querySelector(".play-now");
const modal = document.querySelector("#modal");
const modalClose = document.querySelector("#modalClose");

playNowButton.onclick = () => {
  modal.classList.add("active");
};

modalClose.onclick = () => {
  modal.classList.remove("active");
};

modal.onclick = (event) => {
  if (event.target === modal) {
    modal.classList.remove("active");
  }
};

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    modal.classList.remove("active");
  }
});
const reviewForm = document.getElementById("reviewForm");

reviewForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (email === "" || phone === "") {
    alert("Пожалуйста, заполните почту и номер телефона");
    return;
  }

  window.location.href = "https://t.me/m_king101kg";
});
