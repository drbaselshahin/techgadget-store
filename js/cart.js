class CartPage {
    constructor() {
        this.cart = [];
        this.init();
    }

    init() {
        this.loadCart();
        this.setupEventListeners();
        this.loadRecentlyViewed();
    }

    loadCart() {
        this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
        this.renderCart();
        this.updateCartSummary();
    }

    renderCart() {
        const cartItems = document.getElementById('cart-items');
        const emptyCart = document.getElementById('empty-cart');
        
        if (this.cart.length === 0) {
            emptyCart.style.display = 'block';
            cartItems.innerHTML = '';
            return;
        }
        
        emptyCart.style.display = 'none';
        
        cartItems.innerHTML = this.cart.map(item => `
            <div class="cart-item" data-id="${item.id}" data-color="${item.color}" data-storage="${item.storage}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <div class="item-options">
                        <span>Color: ${item.color}</span>
                        <span>Storage: ${item.storage}</span>
                    </div>
                    <div class="item-price">$${item.price}</div>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-selector">
                        <button class="quantity-btn decrease">-</button>
                        <input type="number" value="${item.quantity}" min="1" max="10" class="quantity-input">
                        <button class="quantity-btn increase">+</button>
                    </div>
                    <button class="remove-item">Remove</button>
                </div>
            </div>
        `).join('');
        
        this.setupCartItemEvents();
    }

    setupCartItemEvents() {
        // Quantity changes
        document.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', (e) => {
                const itemElement = e.target.closest('.cart-item');
                this.updateQuantity(
                    itemElement.dataset.id,
                    itemElement.dataset.color,
                    itemElement.dataset.storage,
                    parseInt(e.target.value)
                );
            });
        });
        
        // Increase quantity
        document.querySelectorAll('.quantity-btn.increase').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const input = e.target.parentElement.querySelector('.quantity-input');
                input.value = Math.min(10, parseInt(input.value) + 1);
                input.dispatchEvent(new Event('change'));
            });
        });
        
        // Decrease quantity
        document.querySelectorAll('.quantity-btn.decrease').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const input = e.target.parentElement.querySelector('.quantity-input');
                input.value = Math.max(1, parseInt(input.value) - 1);
                input.dispatchEvent(new Event('change'));
            });
        });
        
        // Remove items
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemElement = e.target.closest('.cart-item');
                this.removeItem(
                    itemElement.dataset.id,
                    itemElement.dataset.color,
                    itemElement.dataset.storage
                );
            });
        });
    }

    updateQuantity(id, color, storage, quantity) {
        const item = this.cart.find(item => 
            item.id === id && item.color === color && item.storage === storage
        );
        
        if (item) {
            item.quantity = quantity;
            this.saveCart();
            this.renderCart();
            this.updateCartSummary();
        }
    }

    removeItem(id, color, storage) {
        this.cart = this.cart.filter(item => 
            !(item.id === id && item.color === color && item.storage === storage)
        );
        this.saveCart();
        this.renderCart();
        this.updateCartSummary();
    }

    updateCartSummary() {
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = subtotal > 50 ? 0 : 9.99;
        const tax = subtotal * 0.08; // 8% tax
        const total = subtotal + shipping + tax;
        
        document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
        document.getElementById('shipping-cost').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
        document.getElementById('tax-amount').textContent = `$${tax.toFixed(2)}`;
        document.getElementById('total-cost').textContent = `$${total.toFixed(2)}`;
        
        // Update cart count in header
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cart-count').textContent = totalItems;
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    setupEventListeners() {
        // Proceed to checkout
        document.getElementById('proceed-checkout').addEventListener('click', () => {
            if (this.cart.length > 0) {
                window.location.href = 'checkout.html';
            } else {
                alert('Your cart is empty!');
            }
        });
        
        // Apply promo code
        document.getElementById('apply-promo').addEventListener('click', () => {
            const promoCode = document.getElementById('promo-code').value;
            if (promoCode === 'SAVE10') {
                alert('Promo code applied! 10% discount will be applied at checkout.');
            } else {
                alert('Invalid promo code.');
            }
        });
    }

    loadRecentlyViewed() {
        // Mock recently viewed products
        const recentlyViewed = [
            { id: 2, name: 'Samsung Galaxy S24', price: 899, image: '../images/products/galaxy.jpg' },
            { id: 3, name: 'Sony WH-1000XM5', price: 399, image: '../images/products/headphones.jpg' }
        ];
        
        const container = document.getElementById('recently-viewed');
        container.innerHTML = recentlyViewed.map(product => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <h4>${product.name}</h4>
                <div class="product-price">$${product.price}</div>
                <button class="touch-button" onclick="location.href='product-detail.html?id=${product.id}'">
                    View Details
                </button>
            </div>
        `).join('');
    }
}

// Initialize cart page
document.addEventListener('DOMContentLoaded', () => {
    new CartPage();
});