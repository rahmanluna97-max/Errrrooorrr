 
const progressFill = document.getElementById("progressFill");

function updateProgress() {
  if (!progressFill) return;

  const max = document.documentElement.scrollHeight - window.innerHeight;
  const amount = max > 0 ? (window.scrollY / max) * 100 : 0;

  progressFill.style.width = `${Math.min(100, amount)}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-reading");
  });
}

const focusMode = document.getElementById("focusMode");

if (focusMode) {
  focusMode.addEventListener("click", (event) => {
    document.body.classList.toggle("focus-mode");

    event.currentTarget.innerHTML =
      document.body.classList.contains("focus-mode")
        ? 'EXIT FOCUS <span>↙</span>'
        : 'FOCUS MODE <span>↗</span>';
  });
}
