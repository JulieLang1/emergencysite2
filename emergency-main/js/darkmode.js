// const root = document.querySelector("html");
// const btn = document.querySelector("button");

// function toogleDarkMode() {
//   root.classList.toggle("dark");
// }

// btn.addEventListener("click", toogleDarkMode);
const html = document.querySelector("html");
const toggleSwitch = document.querySelector("#theme-toggle");

function toggleSwitchFn(event) {
  const isDark = event.target.check;
  html.classList.toggle("dark", isDark);
}
toggleSwitch.addEventListener("change", toggleSwitchFn);
