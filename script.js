// script.js

// === Add to Cart ===
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.quantity += 1;
  } else {
    product.quantity = 1;
    cart.push(product);
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

// === On Product Page ===
if (window.location.pathname.includes('index.html')) {
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const product = {
        name: btn.dataset.name,
        price: parseFloat(btn.dataset.price)
      };
      addToCart(product);
    });
  });
}

// === On Cart Page ===
if (window.location.pathname.includes('cart.html')) {
  const container = document.getElementById('cart-items');
  const totalElem = document.getElementById('total');
  const checkoutBtn = document.getElementById('checkout-btn');

  function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    container.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
      container.innerHTML = '<p>Your cart is empty.</p>';
      totalElem.textContent = '0';
      return;
    }

    cart.forEach((item, index) => {
      total += item.price * item.quantity;
      const div = document.createElement('div');
      div.classList.add('cart-item');
      div.innerHTML = `
        <span>${item.name}</span>
        <div>
          <button data-index="${index}" class="decrease">−</button>
          <span>${item.quantity}</span>
          <button data-index="${index}" class="increase">+</button>
          <span>$${(item.price * item.quantity).toFixed(2)}</span>
          <button data-index="${index}" class="remove">🗑️</button>
        </div>
      `;
      container.appendChild(div);
    });

    totalElem.textContent = total.toFixed(2);
  }

  container.addEventListener('click', e => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const index = e.target.dataset.index;

    if (e.target.classList.contains('increase')) {
      cart[index].quantity++;
    } else if (e.target.classList.contains('decrease')) {
      if (cart[index].quantity > 1) cart[index].quantity--;
    } else if (e.target.classList.contains('remove')) {
      cart.splice(index, 1);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
  });

  checkoutBtn.addEventListener('click', () => {
    window.location.href = 'checkout.html';
  });

  renderCart();
}

// === On Checkout Page ===
if (window.location.pathname.includes('checkout.html')) {
  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    localStorage.removeItem('cart');
    alert('🎉 Purchase Complete! Thank you for shopping!');
    window.location.href = 'index.html';
  });
}