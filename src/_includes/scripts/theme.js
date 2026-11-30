const root = document.documentElement;
const toggle = document.getElementById("themeToggle");
const knob = document.getElementById("toggleKnob");
const preference = window.matchMedia("(prefers-color-scheme: light)");
const saved = localStorage.getItem("dave-rich-theme");
let mode = saved || (preference.matches ? "light" : "dark");

function applyTheme(nextMode) {
  mode = nextMode;
  root.classList.toggle("light-mode", mode === "light");
  toggle.setAttribute("aria-pressed", String(mode === "light"));
  knob.style.transform =
    mode === "light" ? "translateX(18px)" : "translateX(0)";
  knob.textContent = mode === "light" ? "☀" : "☾";
}
applyTheme(mode);
toggle.addEventListener("click", () => {
  const next = mode === "dark" ? "light" : "dark";
  localStorage.setItem("dave-rich-theme", next);
  applyTheme(next);
});
preference.addEventListener?.("change", (event) => {
  if (!localStorage.getItem("dave-rich-theme"))
    applyTheme(event.matches ? "light" : "dark");
});
document.getElementById("year").textContent = new Date().getFullYear();
