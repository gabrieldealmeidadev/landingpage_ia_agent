function updateThemeIcon() {
  const themeToggle = document.getElementById("themeToggle");
  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.querySelector(".theme-toggle__icon").textContent = isDark
    ? "☀️"
    : "🌙";
}

const savedTheme =
  localStorage.getItem("theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

updateThemeIcon();

// Toggle tema
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateThemeIcon();
});
