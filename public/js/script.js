let cart = [];

function addToCart(item, price) {
  cart.push({ name: item, price: price });
  alert(`${item} added to cart!`);
  updateCart();
}

function updateCart() {
  const cartContainer = document.getElementById('cart-items');
  if (cartContainer) {
    cartContainer.innerHTML = '';
    cart.forEach(item => {
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `<h3>${item.name}</h3><p>₹${item.price}/week</p>`;
      cartContainer.appendChild(div);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateCart();
});