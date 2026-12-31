const productsGrid = document.querySelector(".cards-grid");
const featuredProducts = products
  .filter((product) => product.featured)
  .slice(0, 4);
function createCard(product) {
  return `
    <article class="card">
      <img
        src="${product.image}"
        alt="${product.name} pizza"
        width="600"
        height="600"
        loading="lazy"
      />
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="card-footer">
        <strong>${product.price} EGP</strong>
        <button type="button" class="btn btn-sm add-to-cart" data-id="${product.id}">
          Add to cart
        </button>
      </div>
    </article>
  `;
}
productsGrid.innerHTML = featuredProducts.map(createCard).join("");
