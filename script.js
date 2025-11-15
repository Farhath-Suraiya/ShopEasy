let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price, img) {
    cart.push({ name, price, img });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to Cart!");
}

// CART PAGE DISPLAY
if (document.getElementById("cart-container")) {
    showCart();
}

function showCart() {
    const container = document.getElementById("cart-container");
    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}" width="70">
                ${item.name} - ₹${item.price}
                <button onclick="removeItem(${index})">Remove</button>
            </div>`;
    });

    document.getElementById("total").innerText = total;
}

function removeItem(i) {
    cart.splice(i, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

function checkout() {
    localStorage.setItem("invoice", JSON.stringify(cart));
    localStorage.removeItem("cart");
    window.location.href = "invoice.html";
}

// INVOICE PAGE
if (document.getElementById("invoiceData")) {
    const items = JSON.parse(localStorage.getItem("invoice"));
    let total = 0;
    let html = "<ul>";
    items.forEach(x => {
        total += x.price;
        html += `<li>${x.name} - ₹${x.price}</li>`;
    });
    html += `</ul><h3>Total: ₹${total}</h3>`;
    document.getElementById("invoiceData").innerHTML = html;
}
