const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

const product = products.find(p => p.id === id);

const container = document.getElementById("product-details");

if (product) {

    container.innerHTML = `
        <div class="product-page">

            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="product-info">

                <h1>${product.name}</h1>

                <h2>$${product.price}</h2>

                <p><strong>Category:</strong> ${product.category}</p>

                <p>
                    High-quality ${product.name} made with premium materials.
                    Perfect for everyday use.
                </p>

                <div class="product-buttons">

                    <button onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>

                    <button class="buy-btn" onclick="buyNow(${product.id})">
                        Buy Now
                    </button>

                    <button onclick="history.back()">
                        Back
                    </button>

                </div>

            </div>

        </div>
    `;

}

function addToCart(id){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = products.find(p => p.id === id);

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to Cart");

}

function buyNow(id){

    const product = products.find(p => p.id === id);

    localStorage.setItem("buyNow", JSON.stringify(product));

    window.location.href = "checkout.html";

}