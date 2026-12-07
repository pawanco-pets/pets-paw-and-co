// =====================================
// PAW & CO. - JAVASCRIPT
// =====================================

// CART DATA
let cart = [];

// FORMAT RUPIAH
function formatRupiah(number) {
    return "Rp" + number.toLocaleString("id-ID");
}

// ADD TO CART
document.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", function() {
        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        const existingProduct = cart.find(item => item.name === name);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        alert(name + " berhasil ditambahkan ke keranjang! 🐾");
    });
});

// UPDATE CART
function updateCart() {
    const cartCount = document.getElementById("cartCount");
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    let totalQuantity = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalQuantity += item.quantity;
        totalPrice += item.price * item.quantity;
    });

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = formatRupiah(totalPrice);

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>🐾</h2>
                <p>Your shopping cart is empty.</p>
                <p>Let's find something cute!</p>
            </div>
        `;
        return;
    }

    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <p>${formatRupiah(item.price)} x ${item.quantity}</p>
            </div>

            <button onclick="changeQuantity(${index}, -1)">−</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${index}, 1)">+</button>
            <button onclick="removeItem(${index})">🗑️</button>
        </div>
    `).join("");
}

// CHANGE QUANTITY
function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// REMOVE PRODUCT
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// OPEN CART
const cartModal = document.getElementById("cartModal");

document.getElementById("cartButton").addEventListener("click", function() {
    cartModal.classList.add("active");
    updateCart();
});

// CLOSE CART
document.getElementById("closeCart").addEventListener("click", function() {
    cartModal.classList.remove("active");
});

// CLOSE WHEN CLICKING OUTSIDE
cartModal.addEventListener("click", function(event) {
    if (event.target === cartModal) {
        cartModal.classList.remove("active");
    }
});

// CHECKOUT VIA WHATSAPP
document.getElementById("checkoutButton").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Keranjang kamu masih kosong! 🐾");
        return;
    }

    // GANTI NOMOR INI DENGAN NOMOR WHATSAPP TOKO
    const phoneNumber = "081285358741";

    let message = "Hello Paw & Co.! 🐾\n";
    message += "Saya ingin memesan produk berikut:\n\n";

    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;

        message += "• " + item.name + "\n";
        message += "  Jumlah: " + item.quantity + "\n";
        message += "  Harga: " + formatRupiah(subtotal) + "\n\n";

        total += subtotal;
    });

    message += "Total Pesanan: " + formatRupiah(total);
    message += "\n\nTerima kasih! 💗";

    const whatsappURL =
        "https://wa.me/" + 081285358741 +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
});

// SEARCH PRODUCTS
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const products = document.querySelectorAll(".product-card");
const emptyMessage = document.getElementById("emptyMessage");

function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    let visibleCount = 0;

    products.forEach(product => {
        const name = product.dataset.name.toLowerCase();
        const category = product.dataset.category;

        const matchesSearch = name.includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            product.style.display = "";
            visibleCount++;
        } else {
            product.style.display = "none";
        }
    });

    emptyMessage.style.display =
        visibleCount === 0 ? "block" : "none";
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// CATEGORY BUTTONS
document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", function() {
        const category = this.dataset.category;

        categoryFilter.value = category;
        searchInput.value = "";

        filterProducts();

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// MOBILE NAVIGATION
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

// INITIAL CART
updateCart();