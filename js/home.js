const productsGrid = document.querySelector(".cards-grid");
const featuredProducts = products
  .filter((product) => product.featured)
  .slice(0, 4);
productsGrid.innerHTML = featuredProducts.map(createCard).join("");
