
let products = [
    {
        name: "Classic T-Shirt",
        category: "Clothing",
        price: 1200,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        name: "Running Shoes",
        category: "Shoes",
        price: 3500,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        name: "Ladies Handbag",
        category: "Accessories",
        price: 2500,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        name: "Denim Jacket",
        category: "Clothing",
        price: 2800,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
    },
    {
        name: "Sneakers",
        category: "Shoes",
        price: 4000,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
    },
    {
        name: "Watch",
        category: "Accessories",
        price: 1800,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        name: "White Shirt",
        category: "Clothing",
        price: 1500,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
    },
    {
        name: "Casual Shoes",
        category: "Shoes",
        price: 3200,
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500"
    }
];

let cartCount = 0;

let container = document.getElementById("product-container");

function displayProducts(items) {

    container.innerHTML = "";

    if (items.length === 0) {
        container.innerHTML = "<h3>No products found!</h3>";
        return;
    }

    items.forEach((product) => {

        container.innerHTML += `
            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p class="price">Rs. ${product.price}</p>

                <button onclick="addToCart()">
                    Add to Cart
                </button>

            </div>
        `;
    });
}

function addToCart() {

    cartCount++;

    document.getElementById("cart-count").innerText = cartCount;

    alert("Product added to cart!");
}

function filterProducts(category) {

    if (category === "All") {
        displayProducts(products);
    } else {
        let filtered = products.filter(
            product => product.category === category
        );

        displayProducts(filtered);
    }
}

document.getElementById("search").addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filtered);

});

displayProducts(products);
