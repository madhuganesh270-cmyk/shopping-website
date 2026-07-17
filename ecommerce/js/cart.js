let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cartItems");
const totalElement = document.getElementById("total");

function displayCart() {
    container.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = "<h2>Your cart is empty.</h2>";
        totalElement.textContent = "0";
        return;
    }

    cart.forEach((item, index) => {
        total += item.price;

        container.innerHTML += `
            <div class="card">
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>$${item.price}</p>

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    totalElement.textContent = total;
}

function removeFromCart(index) {
    cart.splice(index, 1); // Remove one item
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart(); // Refresh the cart
}

displayCart();