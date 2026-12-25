// toggle dark/light mode theme
const root = document.documentElement; // the <html> tag
const toggle = document.getElementById("theme-toggle");

toggle.setAttribute("aria-checked", root.classList.contains("dark"));

export function initChangeThems() {
  toggle.addEventListener("click", () => {
    const isDark = root.classList.toggle("dark"); // add or remove "dark"
    toggle.setAttribute("aria-checked", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
    $(".bottom-ending").toggle(500);
  });
}
