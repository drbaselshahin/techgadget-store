// Main application logic
class ECommerceApp {
    constructor() {
        this.cart = [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadProducts();
        this.updateCartCount();
    }

    setupEventListeners() {
        // Mobile menu toggle
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
        }

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav')) {
                navMenu.classList.remove('active');
            }
        });
    }

    loadProducts() {
        // Mock product data - in real app, this would come from an API
        const products = [
            { id: 1, name: "Wireless Earbuds", price: 79.99, image: "images/products/earbuds.jpg" },
            { id: 2, name: "Smart Watch", price: 199.99, image: "images/products/watch.jpg" },
            { id: 3, name: "Phone Case", price: 24.99, image: "images/products/case.jpg" },
            { id: 4, name: "USB-C Cable", price: 19.99, image: "images/products/cable.jpg" }
        ];

        const productGrid = document.getElementById('product-grid');
        
        products.forEach(product => {
            const productCard = this.createProductCard(product);
            productGrid.appendChild(productCard);
        });
    }

    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3>${product.name}</h3>
            <div class="product-price">$${product.price}</div>
            <button class="touch-button add-to-cart" data-id="${product.id}">
                Add to Cart
            </button>
        `;

        // Add to cart functionality
        const addButton = card.querySelector('.add-to-cart');
        addButton.addEventListener('click', () => {
            this.addToCart(product);
        });

        return card;
    }

    addToCart(product) {
        this.cart.push(product);
        this.updateCartCount();
        this.showNotification(`${product.name} added to cart!`);
    }

    updateCartCount() {
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            cartCount.textContent = this.cart.length;
        }
    }

    showNotification(message) {
        // Create toast notification
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #27ae60;
            color: white;
            padding: 15px 20px;
            border-radius: 4px;
            z-index: 1000;
        `;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            document.body.removeChild(toast);
        }, 3000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ECommerceApp();
});