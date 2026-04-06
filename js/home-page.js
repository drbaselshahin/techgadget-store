class HomePage {
    constructor() {
        this.init();
    }

    init() {
        this.loadFeaturedProducts();
        this.setupEventListeners();
        this.updateCartCount();
    }

    setupEventListeners() {
        // Search functionality
        const searchBtn = document.querySelector('.search-btn');
        const searchInput = document.getElementById('search-input');
        
        if (searchBtn && searchInput) {
            searchBtn.addEventListener('click', () => this.performSearch());
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch();
                }
            });
        }

        // Newsletter form
        const newsletterForm = document.getElementById('newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleNewsletterSignup();
            });
        }
    }

    performSearch() {
        const searchInput = document.getElementById('search-input');
        const query = searchInput.value.trim();
        
        if (query) {
            window.location.href = `pages/products.html?search=${encodeURIComponent(query)}`;
        }
    }

    async loadFeaturedProducts() {
        // Mock featured products data
        const featuredProducts = [
            {
                id: 1,
                name: "iPhone 15 Pro",
                price: 999,
                image: "images/products/iphone-15-pro.jpg",
                brand: "apple",
                category: "smartphones"
            },
            {
                id: 2,
                name: "Samsung Galaxy S24",
                price: 899,
                image: "images/products/galaxy-s24.jpg",
                brand: "samsung",
                category: "smartphones"
            },
            {
                id: 3,
                name: "MacBook Air M2",
                price: 1199,
                image: "images/products/macbook-air.jpg",
                brand: "apple",
                category: "laptops"
            },
            {
                id: 4,
                name: "Sony WH-1000XM5",
                price: 399,
                image: "images/products/sony-headphones.jpg",
                brand: "sony",
                category: "accessories"
            }
        ];

        this.renderFeaturedProducts(featuredProducts);
    }

    renderFeaturedProducts(products) {
        const container = document.getElementById('featured-products');
        
        container.innerHTML = products.map(product => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <h3>${product.name}</h3>
                <div class="product-brand">${this.formatBrand(product.brand)}</div>
                <div class="product-price">$${product.price}</div>
                <div class="product-actions">
                    <button class="touch-button add-to-cart" data-id="${product.id}">
                        Add to Cart
                    </button>
                    <a href="pages/product-detail.html?id=${product.id}" class="touch-button secondary">
                        View Details
                    </a>
                </div>
            </div>
        `).join('');

        // Add event listeners to add-to-cart buttons
        container.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.dataset.id;
                this.addToCart(productId);
            });
        });
    }

    formatBrand(brand) {
        return brand.charAt(0).toUpperCase() + brand.slice(1);
    }

    addToCart(productId) {
        // Get product data (in real app, this would be from an API)
        const products = {
            '1': { id: 1, name: "iPhone 15 Pro", price: 999, image: "images/products/iphone-15-pro.jpg" },
            '2': { id: 2, name: "Samsung Galaxy S24", price: 899, image: "images/products/galaxy-s24.jpg" },
            '3': { id: 3, name: "MacBook Air M2", price: 1199, image: "images/products/macbook-air.jpg" },
            '4': { id: 4, name: "Sony WH-1000XM5", price: 399, image: "images/products/sony-headphones.jpg" }
        };

        const product = products[productId];
        if (product) {
            let cart = JSON.parse(localStorage.getItem('cart') || '[]');
            const existingItem = cart.find(item => item.id === product.id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ ...product, quantity: 1 });
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            this.updateCartCount();
            this.showNotification(`${product.name} added to cart!`);
        }
    }

    updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        const cartCountElements = document.querySelectorAll('#cart-count');
        cartCountElements.forEach(element => {
            element.textContent = totalItems;
        });
    }

    showNotification(message) {
        // Create a simple toast notification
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
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            document.body.removeChild(toast);
        }, 3000);
    }

    handleNewsletterSignup() {
        const emailInput = document.querySelector('.newsletter-input');
        const email = emailInput.value.trim();
        
        if (email) {
            // In a real application, you would send this to your backend
            console.log('Newsletter signup:', email);
            this.showNotification('Thanks for subscribing to our newsletter!');
            emailInput.value = '';
        }
    }
}

// Initialize home page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HomePage();
});