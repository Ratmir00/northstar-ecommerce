
// Get cart data from localStorage
function getCart() {
    return JSON.parse(localStorage.getItem("northstar-cart")) || [];
}

// Save cart data to localStorage
function saveCart(cart) {
    console.log("Saving cart:", cart);
    localStorage.setItem("northstar-cart", JSON.stringify(cart));

    updateCartCount();

    window.dispatchEvent(new Event("cartUpdated"));
}

// Add a product to the cart
function addToCart(productId) {

    const cart = getCart();

    // Check whether the product is already in the cart
    const existingItem = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingItem) {

        // Increase quantity if product already exists
        existingItem.quantity++;

    } else {

        // Otherwise, add a new product
        cart.push({
            id: productId,
            quantity: 1
        });

    }

    saveCart(cart);

}

function updateCartCount() {

    const cart = getCart();

    // Calculate total quantity of all products
    const totalItems = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    // Update every cart counter on the page
    document.querySelectorAll(".cart-count").forEach(function(counter) {
        counter.textContent = totalItems;
    });

}
// Initialize cart counter
updateCartCount();

// Synchronize cart counter across browser tabs
window.addEventListener("storage", function(event) {

    if (event.key === "northstar-cart") {
        updateCartCount();
    }

});