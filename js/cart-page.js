const emptyBox = document.querySelector(".cart-empty");
const layout = document.querySelector(".cart-layout");

function renderCart() {
  if (cart.length === 0) {
    emptyBox.hidden = false;
    layout.hidden = true;
  } else {
    emptyBox.hidden = true;
    layout.hidden = false;

    const list = document.querySelector(".cart-list");
    list.innerHTML = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.id);
        return `
          <li class="cart-item">
            <img class="cart-item-image" src="${product.image}" alt="" width="600" height="600" />
            <div class="cart-item-info">
              <h3>${product.name}</h3>
              <p>${product.description}</p>
              <p class="cart-item-price">${product.price} EGP each</p>
              <button type="button" class="cart-text-btn" data-action="remove" data-id="${product.id}">Remove</button>
            </div>
            <div class="cart-stepper">
              <button type="button" data-action="decrease" data-id="${product.id}" aria-label="Decrease ${product.name}">−</button>
              <span class="cart-qty">${item.qty}</span>
              <button type="button" data-action="increase" data-id="${product.id}" aria-label="Increase ${product.name}">+</button>
            </div>
            <strong class="cart-line-total">${product.price * item.qty} EGP</strong>
          </li>
        `;
      })
      .join("");

    let total = 0;
    cart.forEach((item) => {
      const product = products.find((p) => p.id === item.id);
      total += product.price * item.qty;
    });
    const lines = cart.map((item) => {
      const product = products.find((p) => p.id === item.id);
      return `${product.name} x ${item.qty}`;
    });

    const message = `Hi, I want to order:
${lines.join("\n")}
Total: ${total} EGP`;

    const link = document.querySelector(".cart-checkout .btn");
    link.href = `https://wa.me/201221121083?text=${encodeURIComponent(message)}`;
    document.querySelector("[data-subtotal]").textContent = `${total} EGP`;
    document.querySelector("[data-total]").textContent = `${total} EGP`;
  }
}
renderCart();
document.querySelector(".cart-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;
  const item = cart.find((i) => i.id === id);

  if (action === "increase") {
    item.qty++;
  }
  if (action === "decrease" && item.qty > 1) {
    item.qty--;
  }
  if (action === "remove") {
    cart.splice(cart.indexOf(item), 1);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCount();
});
document
  .querySelector('[data-action="clear"]')
  .addEventListener("click", () => {
    cart.length = 0;
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
    updateCount();
  });
