const categories = [
  { key: "classic", title: "Classic" },
  { key: "vegetarian", title: "Vegetarian" },
  { key: "beef", title: "Beef" },
  { key: "meat", title: "Meat & Chicken" },
  { key: "sides", title: "Sides" },
  { key: "drinks", title: "Drinks" },
];
function createSection({ key, title }) {
  const items = products.filter((p) => p.category === key);
  return `
    <section id="${key}" class="menu-section">
        <div class="container menu-section-wrapper">
        <h2 class="section-title">${title}</h2>
        <div class="cards-grid">${items.map(createCard).join("")}</div>
        </div>
    </section>
    `;
}
const sections = document.querySelector(".menu-sections");
sections.innerHTML = categories.map(createSection).join("");
const filterButtons = document.querySelectorAll("[data-filter]");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", b === button));
    sections.querySelectorAll(".menu-section").forEach((section) => {
      section.hidden = filter !== "all" && section.id !== filter;
    });
  });
});
