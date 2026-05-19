const bgMusic = document.getElementById("bgMusic");

if (bgMusic) {
  bgMusic.volume = 0.35;

  const playMusic = () => {
    bgMusic.play().catch(() => {});
  };

  playMusic();

  document.addEventListener("click", playMusic, { once: true });
  document.addEventListener("touchstart", playMusic, { once: true });
  document.addEventListener("keydown", playMusic, { once: true });
}
