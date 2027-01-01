const cart = JSON.parse(localStorage.getItem("cart")) || [];
function addToCart(id) {
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.qty++;
  } else {
    cart.push({ id: id, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  console.log(cart);
  updateCount();
}
document.addEventListener("click", (event) => {
  const button = event.target.closest(".add-to-cart");
  if (!button) return;
  const id = Number(button.dataset.id);
  addToCart(id);
});
function updateCount() {
  let total = 0;
  cart.forEach((item) => {
    total += item.qty;
  });
  document.querySelector(".cart-count").textContent =
    total === 0 ? "" : total > 99 ? "99+" : total;
}
updateCount();
