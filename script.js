document.addEventListener("DOMContentLoaded", () => {
  const intro = document.getElementById("intro");

  setTimeout(() => {
    intro.style.opacity = "0";
    setTimeout(() => {
      intro.style.display = "none";
    }, 1000);
  }, 3000); // 3 секунды
});