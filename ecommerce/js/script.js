// Get cart data from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count in the navbar
const cartCount = document.getElementById("cart-count");

if (cartCount) {
    cartCount.textContent = cart.length;
}