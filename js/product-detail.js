class ProductDetail {
    constructor() {
        this.productId = this.getProductIdFromURL();
        this.selectedColor = 'black';
        this.selectedStorage = '64gb';
        this.quantity = 1;
        this.init();
    }

    init() {
        this.loadProductDetails();
        this.setupEventListeners();
        this.setupTabs();
    }

    getProductIdFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('id') || '1';
    }

    async loadProductDetails() {
        // Mock product data - in real app, this would be an API call
        const product = this.getMockProductData(this.productId);
        this.renderProductDetails(product);
    }

    getMockProductData(id) {
        const products = {
            '1': {
                id: 1,
                name: 'iPhone 15 Pro',
                category: 'smartphones',
                brand: 'apple',
                price: 999,
                originalPrice: 1199,
                description: 'The most advanced iPhone with titanium design and powerful A17 Pro chip.',
                images: [
                    '../images/products/iphone-black.jpg',
                    '../images/products/iphone-white.jpg',
                    '../images/products/iphone-blue.jpg'
                ],
                specifications: {
                    'Display': '6.1-inch Super Retina XDR',
                    'Chip': 'A17 Pro chip',
                    'Storage': '128GB, 256GB, 512GB, 1TB',
                    'Camera': '48MP Main camera',
                    'Battery': 'Up to 23 hours video playback'
                },
                reviews: [
                    { user: 'John D.', rating: 5, comment: 'Amazing phone! The camera is incredible.', date: '2024-01-15' },
                    { user: 'Sarah M.', rating: 4, comment: 'Great performance, but battery could be better.', date: '2024-01-10' }
                ]
            }
            // Add more mock products as needed
        };
        
        return products[id] || products['1'];
    }

    renderProductDetails(product) {
        // Update page title
        document.title = `${product.name} - TechGadget Store`;
        
        // Update breadcrumb
        document.getElementById('product-category').textContent = product.category;
        document.getElementById('product-name').textContent = product.name;
        
        // Update main product info
        document.getElementById('detail-product-name').textContent = product.name;
        document.getElementById('detail-price').textContent = `$${product.price}`;
        
        if (product.originalPrice > product.price) {
            document.getElementById('original-price').textContent = `$${product.originalPrice}`;
            const discount = Math.round((1 - product.price / product.originalPrice) * 100);
            document.getElementById('discount').textContent = `${discount}% OFF`;
        } else {
            document.getElementById('original-price').style.display = 'none';
            document.getElementById('discount').style.display = 'none';
        }
        
        document.getElementById('product-description').textContent = product.description;
        document.getElementById('detailed-description').textContent = product.description;
        
        // Render images
        this.renderProductImages(product.images);
        
        // Render specifications
        this.renderSpecifications(product.specifications);
        
        // Render reviews
        this.renderReviews(product.reviews);
    }

    renderProductImages(images) {
        const mainImage = document.getElementById('main-product-image');
        const thumbnailGallery = document.querySelector('.thumbnail-gallery');
        
        if (images.length > 0) {
            mainImage.src = images[0];
            mainImage.alt = document.getElementById('detail-product-name').textContent;
            
            thumbnailGallery.innerHTML = '';
            images.forEach((image, index) => {
                const thumbnail = document.createElement('img');
                thumbnail.src = image;
                thumbnail.className = `thumbnail ${index === 0 ? 'active' : ''}`;
                thumbnail.alt = `Thumbnail ${index + 1}`;
                thumbnail.addEventListener('click', () => {
                    mainImage.src = image;
                    document.querySelectorAll('.thumbnail').forEach(thumb => thumb.classList.remove('active'));
                    thumbnail.classList.add('active');
                });
                thumbnailGallery.appendChild(thumbnail);
            });
        }
    }

    renderSpecifications(specs) {
        const specsContent = document.getElementById('specs-content');
        specsContent.innerHTML = '';
        
        Object.entries(specs).forEach(([key, value]) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${key}</strong></td>
                <td>${value}</td>
            `;
            specsContent.appendChild(row);
        });
    }

    renderReviews(reviews) {
        const reviewsContainer = document.getElementById('reviews-container');
        reviewsContainer.innerHTML = '';
        
        if (reviews.length === 0) {
            reviewsContainer.innerHTML = '<p>No reviews yet. Be the first to review this product!</p>';
            return;
        }
        
        reviews.forEach(review => {
            const reviewElement = document.createElement('div');
            reviewElement.className = 'review';
            reviewElement.innerHTML = `
                <div class="review-header">
                    <strong>${review.user}</strong>
                    <span class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</span>
                </div>
                <p class="review-comment">${review.comment}</p>
                <div class="review-date">${review.date}</div>
            `;
            reviewsContainer.appendChild(reviewElement);
        });
    }

    setupEventListeners() {
        // Color options
        document.querySelectorAll('.color-option').forEach(option => {
            option.addEventListener('click', (e) => {
                document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('active'));
                e.target.classList.add('active');
                this.selectedColor = e.target.dataset.color;
            });
        });

        // Storage options
        document.querySelectorAll('.storage-option').forEach(option => {
            option.addEventListener('click', (e) => {
                document.querySelectorAll('.storage-option').forEach(opt => opt.classList.remove('active'));
                e.target.classList.add('active');
                this.selectedStorage = e.target.dataset.storage;
            });
        });

        // Quantity selector
        document.getElementById('decrease-qty').addEventListener('click', () => {
            if (this.quantity > 1) {
                this.quantity--;
                document.getElementById('quantity').value = this.quantity;
            }
        });

        document.getElementById('increase-qty').addEventListener('click', () => {
            if (this.quantity < 10) {
                this.quantity++;
                document.getElementById('quantity').value = this.quantity;
            }
        });

        document.getElementById('quantity').addEventListener('change', (e) => {
            this.quantity = Math.max(1, Math.min(10, parseInt(e.target.value) || 1));
            e.target.value = this.quantity;
        });

        // Add to cart
        document.getElementById('add-to-cart-detail').addEventListener('click', () => {
            this.addToCart();
        });

        // Buy now
        document.getElementById('buy-now').addEventListener('click', () => {
            this.addToCart();
            window.location.href = 'checkout.html';
        });

        // Wishlist
        document.getElementById('add-to-wishlist').addEventListener('click', (e) => {
            e.target.textContent = e.target.textContent === '❤️' ? '💔' : '❤️';
            // Implement wishlist functionality
        });
    }

    setupTabs() {
        document.querySelectorAll('.tab-header').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const tabName = e.target.dataset.tab;
                
                // Update active tab
                document.querySelectorAll('.tab-header').forEach(t => t.classList.remove('active'));
                e.target.classList.add('active');
                
                // Show corresponding content
                document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
                document.getElementById(`${tabName}-tab`).classList.add('active');
            });
        });
    }

    addToCart() {
        const product = {
            id: this.productId,
            name: document.getElementById('detail-product-name').textContent,
            price: parseFloat(document.getElementById('detail-price').textContent.replace('$', '')),
            color: this.selectedColor,
            storage: this.selectedStorage,
            quantity: this.quantity,
            image: document.getElementById('main-product-image').src
        };
        
        // Save to localStorage or send to backend
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItem = cart.find(item => item.id === product.id && item.color === product.color && item.storage === product.storage);
        
        if (existingItem) {
            existingItem.quantity += product.quantity;
        } else {
            cart.push(product);
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update cart count
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
        }
        
        // Show confirmation
        alert(`${product.quantity} ${product.name} added to cart!`);
    }
}

// Initialize product detail page
document.addEventListener('DOMContentLoaded', () => {
    new ProductDetail();
});