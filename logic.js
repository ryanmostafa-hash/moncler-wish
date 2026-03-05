function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Produkten lades till i kundvagnen!");
}

function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        container.innerHTML += `
            <div class="cart-item">
                ${item.name} - ${item.price} kr
                <button class="remove-btn" onclick="removeItem(${index})">Ta bort</button>
            </div>
        `;
    });

    totalElement.innerText = "Totalt: " + total + " kr";
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function clearCart() {
    localStorage.removeItem("cart");
    displayCart();
}

function goToCheckout() {
    window.location.href = "checkout.html";
}

function completePurchase() {
    const paymentMethod = document.querySelector('input[name="payment"]:checked');

    if (!paymentMethod) {
        alert("Du måste välja ett betalsätt!");
        return;
    }

    alert("Tack för ditt köp! Betalsätt: " + paymentMethod.value);
    localStorage.removeItem("cart");
    window.location.href = "index.html";
}
