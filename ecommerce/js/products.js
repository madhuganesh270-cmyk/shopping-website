const products = [

    // ===== Nike Shoes (10) =====
    { id: 1, name: "Nike Air Max 90", category: "Shoes", price: 129, image: "images/nike1.jpg" },
    { id: 2, name: "Nike Air Force 1", category: "Shoes", price: 119, image: "images/nike2.jpg" },
    { id: 3, name: "Nike Revolution 7", category: "Shoes", price: 89, image: "images/nike3.jpg" },
    { id: 4, name: "Nike Pegasus 41", category: "Shoes", price: 149, image: "images/nike4.jpg" },
    { id: 5, name: "Nike Downshifter", category: "Shoes", price: 79, image: "images/nike5.jpg" },
    { id: 6, name: "Nike Court Vision", category: "Shoes", price: 99, image: "images/nike6.jpg" },
    { id: 7, name: "Nike Infinity Run", category: "Shoes", price: 169, image: "images/nike7.jpg" },
    { id: 8, name: "Nike Motiva", category: "Shoes", price: 139, image: "images/nike8.jpg" },
    { id: 9, name: "Nike Zoom Fly", category: "Shoes", price: 189, image: "images/nike9.jpg" },
    { id: 10, name: "Nike Winflo", category: "Shoes", price: 119, image: "images/nike10.jpg" },

    // ===== Adidas Shoes (8) =====
    { id: 11, name: "Adidas Ultraboost", category: "Shoes", price: 179, image: "images/adidas1.jpg" },
    { id: 12, name: "Adidas Superstar", category: "Shoes", price: 109, image: "images/adidas2.jpg" },
    { id: 13, name: "Adidas Gazelle", category: "Shoes", price: 99, image: "images/adidas3.jpg" },
    { id: 14, name: "Adidas Samba", category: "Shoes", price: 119, image: "images/adidas4.jpg" },
    { id: 15, name: "Adidas Duramo", category: "Shoes", price: 89, image: "images/adidas5.jpg" },
    { id: 16, name: "Adidas Runfalcon", category: "Shoes", price: 79, image: "images/adidas6.jpg" },
    { id: 17, name: "Adidas Adizero", category: "Shoes", price: 199, image: "images/adidas7.jpg" },
    { id: 18, name: "Adidas Response", category: "Shoes", price: 99, image: "images/adidas8.jpg" },

    // ===== Water Bottles (10) =====
    { id: 19, name: "Steel Water Bottle 500ml", category: "Bottle", price: 19, image: "images/bottle1.jpg" },
    { id: 20, name: "Steel Water Bottle 750ml", category: "Bottle", price: 22, image: "images/bottle2.jpg" },
    { id: 21, name: "Sports Water Bottle", category: "Bottle", price: 15, image: "images/bottle3.jpg" },
    { id: 22, name: "Gym Water Bottle", category: "Bottle", price: 18, image: "images/bottle4.jpg" },
    { id: 23, name: "Insulated Bottle", category: "Bottle", price: 25, image: "images/bottle5.jpg" },
    { id: 24, name: "Travel Bottle", category: "Bottle", price: 17, image: "images/bottle6.jpg" },
    { id: 25, name: "Vacuum Bottle", category: "Bottle", price: 29, image: "images/bottle7.jpg" },
    { id: 26, name: "Sports Flask", category: "Bottle", price: 20, image: "images/bottle8.jpg" },
    { id: 27, name: "Thermal Bottle", category: "Bottle", price: 26, image: "images/bottle9.jpg" },
    { id: 28, name: "Outdoor Water Bottle", category: "Bottle", price: 21, image: "images/bottle10.jpg" },

    // ===== U.S. Polo Assn. T-Shirts (5) =====
    { id: 29, name: "U.S. Polo Assn. Black T-Shirt", category: "Tshirt", price: 35, image: "images/polo1.jpg" },
    { id: 30, name: "U.S. Polo Assn. White T-Shirt", category: "Tshirt", price: 35, image: "images/polo2.jpg" },
    { id: 31, name: "U.S. Polo Assn. Navy T-Shirt", category: "Tshirt", price: 39, image: "images/polo3.jpg" },
    { id: 32, name: "U.S. Polo Assn. Green T-Shirt", category: "Tshirt", price: 39, image: "images/polo4.jpg" },
    { id: 33, name: "U.S. Polo Assn. Grey T-Shirt", category: "Tshirt", price: 35, image: "images/polo5.jpg" },

    // ===== Puma Shoes (12) =====
    { id: 34, name: "Puma RS-X", category: "Shoes", price: 129, image: "images/puma1.jpg" },
    { id: 35, name: "Puma Flyer Runner", category: "Shoes", price: 89, image: "images/puma2.jpg" },
    { id: 36, name: "Puma Smash", category: "Shoes", price: 79, image: "images/puma3.jpg" },
    { id: 37, name: "Puma Velocity Nitro", category: "Shoes", price: 159, image: "images/puma4.jpg" },
    { id: 38, name: "Puma Softride", category: "Shoes", price: 99, image: "images/puma5.jpg" },
    { id: 39, name: "Puma Rebound", category: "Shoes", price: 109, image: "images/puma6.jpg" },
    { id: 40, name: "Puma Caven", category: "Shoes", price: 89, image: "images/puma7.jpg" },
    { id: 41, name: "Puma Electron", category: "Shoes", price: 95, image: "images/puma8.jpg" },
    { id: 42, name: "Puma Ferrari Edition", category: "Shoes", price: 179, image: "images/puma9.jpg" },
    { id: 43, name: "Puma Trinity", category: "Shoes", price: 119, image: "images/puma10.jpg" },
    { id: 44, name: "Puma Graviton", category: "Shoes", price: 109, image: "images/puma11.jpg" },
    { id: 45, name: "Puma X-Ray", category: "Shoes", price: 115, image: "images/puma12.jpg" }

];

const container = document.getElementById("products");
const search = document.getElementById("search");

function displayProducts(productList) {
    container.innerHTML = "";

    productList.forEach(product => {
       container.innerHTML += `
    <div class="card">

        <img src="${product.image}" alt="${product.name}">

        <h3>${product.name}</h3>

        <p>$${product.price}</p>

        <div class="card-buttons">

            <button onclick="window.location.href='product.html?id=${product.id}'">
                Open Item
            </button>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

        </div>

    </div>
`;
    });
}

displayProducts(products);

search.addEventListener("keyup", () => {
    const keyword = search.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );

    displayProducts(filtered);
});

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(products.find(product => product.id === id));

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to Cart");
} 