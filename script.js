const products = [
    {
        id: "gulmohar-saree",
        name: "Gulmohar Handloom Saree",
        category: "Sarees",
        categories: ["women", "sarees", "festive"],
        price: 1899,
        badge: "A little special",
        description: "A graceful drape for all the moments worth keeping.",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=82"
    },
    {
        id: "everyday-kurta",
        name: "The Easy-Breezy Kurta",
        category: "Women",
        categories: ["women"],
        price: 899,
        badge: "Everyday favourite",
        description: "Soft, easy and ready for wherever the day goes.",
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e5?auto=format&fit=crop&w=700&q=82"
    },
    {
        id: "rangrez-set",
        name: "Rangrez Festive Set",
        category: "Festive",
        categories: ["women", "festive"],
        price: 2299,
        badge: "Made to celebrate",
        description: "A joyful pop of colour for your next get-together.",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=82"
    },
    {
        id: "linen-shirt",
        name: "Sunday Linen Shirt",
        category: "Men",
        categories: ["men"],
        price: 999,
        badge: "Easy does it",
        description: "A breathable classic for sunny days and late starts.",
        image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=82"
    },
    {
        id: "gulabi-dupatta",
        name: "Gulabi Phulkari Dupatta",
        category: "Festive",
        categories: ["women", "sarees", "festive"],
        price: 749,
        badge: "Little bit of magic",
        description: "The finishing touch that makes an outfit yours.",
        image: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=700&q=82"
    },
    {
        id: "everyday-kurta-men",
        name: "The Everyday Kurta",
        category: "Men",
        categories: ["men", "festive"],
        price: 1199,
        badge: "A good all-rounder",
        description: "Comfortable enough for every day, polished enough for plans.",
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=82"
    },
    {
        id: "little-sunshine",
        name: "Little Sunshine Dress",
        category: "Kids",
        categories: ["kids", "festive"],
        price: 799,
        badge: "For tiny twirls",
        description: "Made for big smiles, small adventures and very fast feet.",
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=82"
    },
    {
        id: "chanderi-saree",
        name: "Chanderi Evening Saree",
        category: "Sarees",
        categories: ["women", "sarees", "festive"],
        price: 2599,
        badge: "A keepsake piece",
        description: "A timeless favourite with a lovely little shimmer.",
        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=700&q=82"
    },
    {
        id: "classic-cotton-shirt",
        name: "The Classic Cotton Shirt",
        category: "Men",
        categories: ["men"],
        price: 849,
        badge: "Wear on repeat",
        description: "An easy wardrobe staple that always feels just right.",
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=82"
    },
    {
        id: "little-explorer",
        name: "Little Explorer Set",
        category: "Kids",
        categories: ["kids"],
        price: 699,
        badge: "Ready, set, play",
        description: "A comfy little outfit for very important adventures.",
        image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=700&q=82"
    },
    {
        id: "mehfil-kurta-set",
        name: "Mehfil Kurta Set",
        category: "Festive",
        categories: ["women", "festive"],
        price: 1799,
        badge: "Party, sorted",
        description: "All dressed up, without losing that lovely ease.",
        image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93e7?auto=format&fit=crop&w=700&q=82"
    },
    {
        id: "mini-me-kurta",
        name: "Mini-Me Kurta Set",
        category: "Kids",
        categories: ["kids", "festive"],
        price: 1099,
        badge: "Family favourite",
        description: "A little festive charm for your favourite little person.",
        image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=700&q=82"
    }
];

const productGrid = document.getElementById("product-grid");
const filterRow = document.getElementById("filter-row");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const emptyState = document.getElementById("empty-state");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartItems = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartBottom = document.getElementById("cart-bottom");
const toast = document.getElementById("toast");
const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
});

let activeCategory = "all";
let cart = loadCart();
let toastTimer;

function loadCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem("mahalaxmi-cart") || "[]");
        if (!Array.isArray(savedCart)) throw new Error("Saved bag is not a list");
        return savedCart.reduce((items, item) => {
            const productExists = products.some((product) => product.id === item.id);
            if (productExists && Number.isInteger(item.quantity) && item.quantity > 0) {
                items[item.id] = Math.min(item.quantity, 99);
            }
            return items;
        }, {});
    } catch (error) {
        localStorage.removeItem("mahalaxmi-cart");
        return {};
    }
}

function saveCart() {
    localStorage.setItem("mahalaxmi-cart", JSON.stringify(
        Object.entries(cart).map(([id, quantity]) => ({ id, quantity }))
    ));
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function renderProducts() {
    const query = searchInput.value.trim().toLowerCase();
    const filteredProducts = products.filter((product) => {
        const matchesCategory = activeCategory === "all" || product.categories.includes(activeCategory);
        const matchesSearch = `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });

    if (sortSelect.value === "low-high") filteredProducts.sort((a, b) => a.price - b.price);
    if (sortSelect.value === "high-low") filteredProducts.sort((a, b) => b.price - a.price);

    productGrid.innerHTML = filteredProducts.map((product) => `
        <article class="product-card">
            <div class="product-image-wrap">
                <img class="product-image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">
                <span class="product-badge">${escapeHTML(product.badge)}</span>
                <button class="quick-add" type="button" data-add="${escapeHTML(product.id)}" aria-label="Add ${escapeHTML(product.name)} to your bag">Add to bag +</button>
            </div>
            <div class="product-info">
                <p class="product-category">${escapeHTML(product.category)}</p>
                <div class="product-title-row"><h3 class="product-title">${escapeHTML(product.name)}</h3><span class="product-price">${currency.format(product.price)}</span></div>
                <p class="product-description">${escapeHTML(product.description)}</p>
            </div>
        </article>
    `).join("");

    emptyState.hidden = filteredProducts.length !== 0;
}

function renderCart() {
    const cartEntries = Object.entries(cart)
        .map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity }))
        .filter((entry) => entry.product);
    const itemCount = cartEntries.reduce((total, entry) => total + entry.quantity, 0);
    const subtotal = cartEntries.reduce((total, entry) => total + entry.product.price * entry.quantity, 0);

    document.getElementById("cart-count").textContent = itemCount;
    document.getElementById("cart-title-count").textContent = `(${itemCount})`;
    document.getElementById("cart-subtotal").textContent = currency.format(subtotal);
    cartEmpty.hidden = itemCount > 0;
    cartBottom.hidden = itemCount === 0;
    cartItems.innerHTML = cartEntries.map(({ product, quantity }) => `
        <article class="cart-line">
            <img src="${escapeHTML(product.image)}" alt="" loading="lazy">
            <div class="cart-line-info">
                <strong>${escapeHTML(product.name)}</strong>
                <small>${currency.format(product.price)} each</small>
                <div class="quantity-control" aria-label="Quantity for ${escapeHTML(product.name)}">
                    <button type="button" data-quantity="${escapeHTML(product.id)}" data-change="-1" aria-label="Remove one ${escapeHTML(product.name)}">−</button>
                    <span>${quantity}</span>
                    <button type="button" data-quantity="${escapeHTML(product.id)}" data-change="1" aria-label="Add one ${escapeHTML(product.name)}">+</button>
                </div>
            </div>
            <div class="cart-line-end">
                <strong>${currency.format(product.price * quantity)}</strong>
                <button class="remove-item" type="button" data-remove="${escapeHTML(product.id)}">Remove</button>
            </div>
        </article>
    `).join("");
}

function setCategory(category) {
    activeCategory = category;
    filterRow.querySelectorAll("[data-filter]").forEach((button) => {
        const isActive = button.dataset.filter === category;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    renderProducts();
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2300);
}

function openCart() {
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    cartBackdrop.hidden = false;
    document.body.classList.add("cart-open");
    window.requestAnimationFrame(() => cartBackdrop.classList.add("visible"));
    document.getElementById("close-cart").focus();
}

function closeCart() {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    cartBackdrop.classList.remove("visible");
    document.body.classList.remove("cart-open");
    window.setTimeout(() => {
        if (!cartDrawer.classList.contains("open")) cartBackdrop.hidden = true;
    }, 250);
    document.getElementById("open-cart").focus();
}

function addToCart(productId) {
    cart[productId] = Math.min((cart[productId] || 0) + 1, 99);
    saveCart();
    renderCart();
    showToast("A lovely choice — added to your bag.");
}

productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(button.dataset.add);
});

filterRow.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (button) setCategory(button.dataset.filter);
});

document.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
        setCategory(button.dataset.category);
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });
});

document.querySelectorAll("[data-nav-category]").forEach((link) => {
    link.addEventListener("click", () => setCategory(link.dataset.navCategory));
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
document.getElementById("open-cart").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
document.getElementById("continue-shopping").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

cartItems.addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove]");
    const quantityButton = event.target.closest("[data-quantity]");

    if (removeButton) {
        delete cart[removeButton.dataset.remove];
    } else if (quantityButton) {
        const productId = quantityButton.dataset.quantity;
        const nextQuantity = (cart[productId] || 0) + Number(quantityButton.dataset.change);
        if (nextQuantity <= 0) delete cart[productId];
        else cart[productId] = Math.min(nextQuantity, 99);
    } else {
        return;
    }

    saveCart();
    renderCart();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && cartDrawer.classList.contains("open")) closeCart();
});

document.getElementById("checkout-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const customerName = String(formData.get("customerName")).trim();
    const customerPhone = String(formData.get("customerPhone")).trim();
    const customerAddress = String(formData.get("customerAddress")).trim();
    const orderLines = Object.entries(cart).map(([id, quantity]) => {
        const product = products.find((item) => item.id === id);
        return product ? `• ${product.name} × ${quantity} — ${currency.format(product.price * quantity)}` : null;
    }).filter(Boolean);
    const subtotal = Object.entries(cart).reduce((total, [id, quantity]) => {
        const product = products.find((item) => item.id === id);
        return total + (product ? product.price * quantity : 0);
    }, 0);
    const message = [
        "Hello Mahalaxmi Vastralay! I’d like to place an order:",
        "",
        ...orderLines,
        "",
        `Subtotal: ${currency.format(subtotal)}`,
        "",
        `Name: ${customerName}`,
        `Phone: ${customerPhone}`,
        `Delivery address: ${customerAddress}`,
        "",
        "Please confirm availability and delivery details. Thank you!"
    ].join("\n");
    window.open(`https://wa.me/916420355701?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
setCategory("all");
renderCart();
