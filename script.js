const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");

function setMenu(open) {
  mainNav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
}

menuButton.addEventListener("click", () => {
  setMenu(!mainNav.classList.contains("open"));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) setMenu(false);
});
