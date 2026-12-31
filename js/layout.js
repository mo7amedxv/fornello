const menuBtn = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const navLinks = nav.querySelectorAll(".nav-link");
function closeMenu() {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", false);
}
menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});
navLinks.forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});
