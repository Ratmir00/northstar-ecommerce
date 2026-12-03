console.log("Northstar website loaded successfully!");


// Display products in the catalog

// Catalog elements
// Run catalog code only on the catalog page
const catalogContainer = document.querySelector(".catalog-container");

if (catalogContainer) {
const productCount = document.querySelector("#product-count");
const filterButtons = document.querySelectorAll(".filter-button");
const searchInput = document.querySelector("#product-search");
const sortSelect = document.querySelector("#sort-products");
const minPriceInput = document.querySelector("#min-price");
const maxPriceInput = document.querySelector("#max-price");
const applyPriceButton = document.querySelector("#apply-price-filter");
const resetPriceButton = document.querySelector("#reset-price-filter");

// Current filters
let selectedCategory = "All";
let searchQuery = "";
let minPrice = null;
let maxPrice = null;


// Display products
function displayProducts() {

    // Filter products by category and search
    const filteredProducts = products.filter(function(product) {

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchQuery);

        const matchesMinPrice =
            minPrice === null || product.price >= minPrice;

        const matchesMaxPrice =
            maxPrice === null || product.price <= maxPrice;

    return matchesCategory &&
       matchesSearch &&
       matchesMinPrice &&
       matchesMaxPrice;

    });

    // Sort products by price
if (sortSelect.value === "low-high") {

    filteredProducts.sort(function(a, b) {
        return a.price - b.price;
    });

}

else if (sortSelect.value === "high-low") {

    filteredProducts.sort(function(a, b) {
        return b.price - a.price;
    });

}

    // Clear previous products
    catalogContainer.innerHTML = "";

    // Update product count
    productCount.textContent =
        `Showing ${filteredProducts.length} products`;

    // Show message when no products match
    if (filteredProducts.length === 0) {

        catalogContainer.innerHTML = `
    <div class="no-products">
        <div class="no-products-icon">⌕</div>
        <h3>No products found</h3>
        <p>Try another search or select a different category.</p>
    </div>
`;

    return;
}

    // Generate product cards
    filteredProducts.forEach(function(product) {

        const productCard = document.createElement("div");

        productCard.classList.add("product-card");

        productCard.innerHTML = `
    <a href="product-details.html?id=${product.id}" class="product-card-link">

        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>

        <h3>${product.name}</h3>

        <p>$${product.price.toFixed(2)}</p>

    </a>
`;

        catalogContainer.appendChild(productCard);

    });

}


// Category filtering
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayProducts();

    });

});


// Product search
searchInput.addEventListener("input", function() {

    searchQuery = searchInput.value.toLowerCase().trim();

    displayProducts();

});

// Product sorting
sortSelect.addEventListener("change", function() {
    displayProducts();
});

// Apply price filter
applyPriceButton.addEventListener("click", function() {

    const minValue = minPriceInput.value;
    const maxValue = maxPriceInput.value;

    minPrice = minValue === "" ? null : Number(minValue);
    maxPrice = maxValue === "" ? null : Number(maxValue);

    if (
        (minPrice !== null && minPrice < 0) ||
        (maxPrice !== null && maxPrice < 0) ||
        (minPrice !== null && maxPrice !== null && minPrice > maxPrice)
    ) {
        alert("Please enter a valid price range.");
        return;
    }

    displayProducts();

});


// Reset price filter
resetPriceButton.addEventListener("click", function() {

    minPrice = null;
    maxPrice = null;

    minPriceInput.value = "";
    maxPriceInput.value = "";

    displayProducts();

});

// Initial display
displayProducts();
}
