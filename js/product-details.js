
// Get the product ID from the URL
const urlParams = new URLSearchParams(window.location.search);

const productId = Number(urlParams.get("id"));

// Find the selected product
const selectedProduct = products.find(function(product) {
    return product.id === productId;
});

// Get product detail elements
const detailImage = document.querySelector("#detail-image");
const detailCategory = document.querySelector("#detail-category");
const detailName = document.querySelector("#detail-name");
const detailPrice = document.querySelector("#detail-price");
const detailDescription = document.querySelector("#detail-description");

// Display the selected product
if (selectedProduct) {

    detailImage.src = selectedProduct.image;
    detailImage.alt = selectedProduct.name;

    detailCategory.textContent = selectedProduct.category;
    detailName.textContent = selectedProduct.name;
    detailPrice.textContent = "$" + selectedProduct.price.toFixed(2);
    detailDescription.textContent = selectedProduct.description;

    // Add product to cart
const addToCartButton = document.querySelector("#add-to-cart");

addToCartButton.addEventListener("click", function() {

    addToCart(selectedProduct.id);

    addToCartButton.textContent = "Added to Cart!";

});

} else {

    document.querySelector(".product-details").innerHTML = `
        <div class="no-products">
            <h2>Product not found</h2>
            <p>The product you're looking for doesn't exist.</p>
            <a href="products.html">Return to shop</a>
        </div>
    `;

}
