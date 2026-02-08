document.addEventListener("DOMContentLoaded", () => {
  const intro = document.getElementById("intro");
  const reveal = document.getElementById("reveal");
  const btn = document.getElementById("continueBtn");
  const music = document.getElementById("bg-music");
  const sweep = document.getElementById("lightSweep");

  btn.addEventListener("click", () => {
    intro.classList.remove("active");
    reveal.classList.add("active");

    // RESET & RESTART LIGHT SWEEP
    sweep.style.animation = "none";
    sweep.offsetHeight; // force reflow
    sweep.style.animation = "sweep 3s ease forwards";

    // Start music slightly after reveal
    setTimeout(() => {
      music.volume = 0.5;
      music.play().catch(() => {});
    }, 1200);
  });
});
