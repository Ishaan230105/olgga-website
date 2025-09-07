// Splash screen and navbar logic
window.addEventListener("load", () => {
  const splash = document.getElementById("splash-screen");
  const navbar = document.getElementById("navbar");
  const main = document.getElementById("main-content");

  if (splash) {
    setTimeout(() => {
      splash.classList.add("fade-out");
      setTimeout(() => {
        splash.style.display = "none";
        navbar.classList.add("show");
        main.classList.add("show");
      }, 1000);
    }, 2500);
  } else {
    navbar.classList.add("show");
    main.classList.add("show");
  }

  updateUIFromCart();
  updateCartCount();
});

// Navbar scroll transparency
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("transparent");
  } else {
    navbar.classList.remove("transparent");
  }
});

// Carousel
function scrollCarousel(type, direction) {
  const carousel = document.getElementById(`carousel-${type}`);
  const cardWidth = carousel.querySelector('.team-card-container').offsetWidth + 30;
  carousel.scrollBy({ left: cardWidth * direction, behavior: 'smooth' });
}

// CART LOGIC
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || {};
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function increaseQty(productId) {
  const cart = getCart();
  cart[productId] = (cart[productId] || 0) + 1;
  saveCart(cart);
  document.getElementById(`qty-${productId}`).innerText = cart[productId];
  updateCartCount();
}

function decreaseQty(productId) {
  const cart = getCart();
  if (cart[productId]) {
    cart[productId]--;
    if (cart[productId] <= 0) {
      delete cart[productId];
    }
    saveCart(cart);
    document.getElementById(`qty-${productId}`).innerText = cart[productId] || 0;
    updateCartCount();
  }
}

function updateUIFromCart() {
  const cart = getCart();
  for (const id in cart) {
    const qtySpan = document.getElementById(`qty-${id}`);
    if (qtySpan) {
      qtySpan.innerText = cart[id];
    }
  }
}

function updateCartCount() {
  const cart = getCart();
  let total = 0;
  for (const id in cart) {
    total += cart[id];
  }
  const cartCount = document.getElementById("cart-count");
  if (cartCount) cartCount.innerText = total;
}
