
// Get the cart container
const cartItemsContainer = document.querySelector("#cart-items");


function updateCartSummary(cart) {

    // Calculate subtotal
    let subtotal = 0;

    cart.forEach(function(item) {

        const product = products.find(function(product) {
            return product.id === item.id;
        });

        if (product) {
            subtotal += product.price * item.quantity;
        }

    });

    // Calculate shipping
    let shipping = 0;

    if (subtotal > 0 && subtotal < 100) {
        shipping = 5;
    }

    // Calculate total
    const total = subtotal + shipping;

    // Update HTML
    document.querySelector("#cart-subtotal").textContent =
        "$" + subtotal.toFixed(2);

    document.querySelector("#cart-shipping").textContent =
        shipping === 0 && subtotal >= 100 ? "Free" : "$" + shipping.toFixed(2);

    document.querySelector("#cart-total").textContent =
        "$" + total.toFixed(2);

}

// Display cart products
function displayCart() {

    const cart = getCart();

    updateCartSummary(cart);

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {

        

        cartItemsContainer.innerHTML = `
            <div class="no-products">
                <h3>Your cart is empty</h3>
                <p>Explore our collection and add something you like.</p>
                <a href="products.html">Start Shopping</a>
            </div>
        `;

        return;
    }

    cart.forEach(function(item) {

        const product = products.find(function(product) {
            return product.id === item.id;
        });

        if (!product) return;

        const cartItem = document.createElement("div");

        cartItem.classList.add("cart-item");

        
cartItem.innerHTML = `
    <div class="cart-item-image">
        <img src="${product.image}" alt="${product.name}">
    </div>

    <div class="cart-item-info">
        <h3>${product.name}</h3>
        <p>$${product.price.toFixed(2)}</p>

        <div class="quantity-controls">
            <button data-action="decrease" data-id="${product.id}">−</button>

            <span>${item.quantity}</span>

            <button data-action="increase" data-id="${product.id}">+</button>
        </div>

        <button class="remove-item" data-action="remove" data-id="${product.id}">
            Remove
        </button>
    </div>
`;


        cartItemsContainer.appendChild(cartItem);

    });

}

// Initial display
displayCart();


// Handle cart button clicks
cartItemsContainer.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    const cart = getCart();

    const item = cart.find(function(item) {
        return item.id === productId;
    });

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    else if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            const updatedCart = cart.filter(function(item) {
                return item.id !== productId;
            });

            saveCart(updatedCart);
            displayCart();
            return;
        }
    }

    else if (action === "remove") {

        const updatedCart = cart.filter(function(item) {
            return item.id !== productId;
        });

        saveCart(updatedCart);
        displayCart();
        return;
    }

    saveCart(cart);

    displayCart();

   

});

 // Update cart when changed in the same tab
    window.addEventListener("cartUpdated", function() {
    displayCart();
});

// Update cart when changed in another tab
window.addEventListener("storage", function(event) {
    if (event.key === "northstar-cart") {
        console.log("Updating cart display...");
        displayCart();
    }
});