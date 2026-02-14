// Product Data
const products = [
    {
        id: 1,
        title: "Classic Trench Coat",
        price: 15999,
        category: "clothing",
        image: "./images/trench_coat.png",
        badge: "Essential"
    },
    {
        id: 2,
        title: "Leather Crossbody Bag",
        price: 8500,
        category: "bags",
        image: "./images/leather_bag.png",
        badge: "Top Rated"
    },
    {
        id: 3,
        title: "Pointed Stiletto Heels",
        price: 12500,
        category: "footwear",
        image: "./images/stiletto_heels.png",
        badge: "New"
    },
    {
        id: 4,
        title: "18k Gold Diamond Pendant",
        price: 35000,
        category: "jewelry",
        image: "./images/diamond_pendant.png",
        badge: "Premium"
    },
    {
        id: 5,
        title: "Minimalist Silk Dress",
        price: 18000,
        category: "clothing",
        image: "./images/silk_dress.png",
        badge: ""
    },
    {
        id: 6,
        title: "Vegan Leather Tote",
        price: 4500,
        category: "bags",
        image: "./images/leather_tote.png",
        badge: "Sale"
    },
    {
        id: 7,
        title: "Urban Leather Sneakers",
        price: 9500,
        category: "footwear",
        image: "./images/leather_sneakers.png",
        badge: ""
    },
    {
        id: 8,
        title: "Silver Minimalist Watch",
        price: 14500,
        category: "jewelry",
        image: "./images/silver_watch.png",
        badge: ""
    }
];

// App State
let cart = JSON.parse(localStorage.getItem('elite_cart')) || [];
let currentCategory = 'all';
let currentSearch = '';
let maxPrice = 50000;

// DOM Elements
const productGrid = document.getElementById('productGrid');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartCountElements = document.querySelectorAll('.cart-count');
const cartCountTitle = document.getElementById('cartCountTitle');
const cartTotalAmount = document.getElementById('cartTotalAmount');
const openCartBtn = document.getElementById('openCart');
const closeCartBtn = document.getElementById('closeCart');
const continueShoppingBtn = document.getElementById('continueShopping');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const notification = document.getElementById('notification');

// Initialize App
function init() {
    renderProducts();
    updateCartUI();
    setupEventListeners();
}

// Render Products
function renderProducts() {
    const filteredProducts = products.filter(product => {
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        const matchesSearch = product.title.toLowerCase().includes(currentSearch.toLowerCase());
        const matchesPrice = product.price <= maxPrice;
        return matchesCategory && matchesSearch && matchesPrice;
    });

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <div class="loading-state">
                <i data-lucide="search-x" size="48"></i>
                <p>No products found matching your criteria.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    productGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <img src="${product.image}" alt="${product.title}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
                <button class="btn btn-primary add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');

    // Re-initialize icons for newly added HTML
    lucide.createIcons();
}

// Cart Logic
window.addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showNotification(`Added ${product.title} to cart`);
};

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Update Counts
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => el.textContent = totalItems);
    cartCountTitle.textContent = `(${totalItems})`;

    // Update Items List
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-message">
                <i data-lucide="shopping-cart" size="48"></i>
                <p>Your cart is empty</p>
                <button class="btn btn-primary" id="continueShoppingInner">Continue Shopping</button>
            </div>
        `;
        document.getElementById('continueShoppingInner')?.addEventListener('click', closeCart);
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <p class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</p>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Update Total
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalAmount.textContent = `₹${totalAmount.toLocaleString('en-IN')}`;

    lucide.createIcons();
}

function saveCart() {
    localStorage.setItem('elite_cart', JSON.stringify(cart));
}

// UI Interactions
function toggleCart() {
    cartOverlay.classList.toggle('active');
    document.body.style.overflow = cartOverlay.classList.contains('active') ? 'hidden' : '';
}

function closeCart() {
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function showNotification(message) {
    notification.innerHTML = `<i data-lucide="check-circle" size="18"></i> ${message}`;
    notification.classList.add('show');
    lucide.createIcons();
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Event Listeners
function setupEventListeners() {
    openCartBtn.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) closeCart();
    });
    continueShoppingBtn.addEventListener('click', closeCart);

    // Mobile Menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    mobileMenuBtn?.addEventListener('click', () => {
        showNotification("Mobile menu feature coming soon!");
    });

    // Checkout button
    const checkoutBtn = document.querySelector('.checkout-btn');
    checkoutBtn?.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification("Your cart is empty!");
            return;
        }
        showNotification("Checking out... Feature coming soon!");
        cart = [];
        saveCart();
        updateCartUI();
        setTimeout(closeCart, 1000);
    });

    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        renderProducts();
    });

    categoryFilter.addEventListener('change', (e) => {
        currentCategory = e.target.value;
        renderProducts();
    });

    priceRange.addEventListener('input', (e) => {
        maxPrice = parseInt(e.target.value);
        priceValue.textContent = `₹${maxPrice.toLocaleString('en-IN')}`;
        renderProducts();
    });
}

// Global functions for inline onclicks
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;

// Start the app
document.addEventListener('DOMContentLoaded', init);
