
const placeOrderButton = document.querySelector("#place-order-button");
const checkoutItems = document.querySelector("#checkout-items");

const checkoutSubtotal = document.querySelector("#checkout-subtotal");
const checkoutShipping = document.querySelector("#checkout-shipping");
const checkoutTotal = document.querySelector("#checkout-total");

function displayCheckoutSummary() {
    const cart = getCart();
    placeOrderButton.disabled = cart.length === 0;
    checkoutItems.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {
        checkoutItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(function(item) {
        const product = products.find(function(product) {
            return product.id === item.id;
        });

        if (!product) {
            return;
        }

        const itemTotal = product.price * item.quantity;
        subtotal += itemTotal;

        const checkoutItem = document.createElement("div");
        checkoutItem.classList.add("checkout-item");

        checkoutItem.innerHTML = `
            <span class="checkout-item-name">
                ${product.name} x ${item.quantity}
            </span>

            <span class="checkout-item-price">
                $${itemTotal.toFixed(2)}
            </span>
        `;

        checkoutItems.appendChild(checkoutItem);
    });

    let shipping = 0;

    if (subtotal > 0 && subtotal < 100) {
        shipping = 5;
    }

    checkoutSubtotal.textContent = "$" + subtotal.toFixed(2);

    checkoutShipping.textContent = shipping === 0 && subtotal > 0
        ? "Free"
        : "$" + shipping.toFixed(2);

    checkoutTotal.textContent = "$" + (subtotal + shipping).toFixed(2);
}

displayCheckoutSummary();


const checkoutForm = document.querySelector("#checkout-form");

// Update when the cart changes in the same tab
window.addEventListener("cartUpdated", function() {
    displayCheckoutSummary();
});

// Update when the cart changes in another tab
window.addEventListener("storage", function(event) {
    if (event.key === "northstar-cart") {
        displayCheckoutSummary();
    }
});

checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    saveCart([]);

    window.location.href = "order-success.html";
});
