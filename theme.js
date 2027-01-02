// Runs before the page is drawn, so a dark page does not flash white.
let theme = null;
try { theme = localStorage.getItem("theme"); } catch {}
document.documentElement.classList.toggle("dark", theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
