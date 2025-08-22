const THEME_KEY = "theme";
const ROOT = document.documentElement;
const switchEl = document.getElementById("theme-switch");
const media = window.matchMedia("(prefers-color-scheme: dark)");
const labelText = document.querySelector('.label-text');

function updateLabel(mode) {
  if (mode === "auto") {
    labelText.textContent = "Auto (System)";
  } else if (mode === "dark") {
    labelText.textContent = "Dark mode";
  } else {
    labelText.textContent = "Light mode";
  }
}

function applyTheme(mode) {
  if (mode === "auto") {
    ROOT.setAttribute("data-theme", media.matches ? "dark" : "light");
  } else {
    ROOT.setAttribute("data-theme", mode);
  }
  updateLabel(mode);
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "auto";
  applyTheme(saved);
  const isDark = ROOT.getAttribute("data-theme") === "dark";
  switchEl.checked = isDark;

  if (saved === "auto") {
    media.addEventListener("change", () => {
      applyTheme("auto");
      switchEl.checked = ROOT.getAttribute("data-theme") === "dark";
    });
  }
}

function onToggle() {
  const current = localStorage.getItem(THEME_KEY) || "auto";
  let next;

  if (current === "auto") {
    next = ROOT.getAttribute("data-theme") === "dark" ? "light" : "dark";
  } else {
    next = current === "dark" ? "light" : "dark";
  }

  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

switchEl.addEventListener("change", onToggle);
initTheme();
