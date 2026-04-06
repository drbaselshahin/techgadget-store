class ProductsPage {
    constructor() {
        this.currentPage = 1;
        this.productsPerPage = 8;
        this.filters = {
            category: '',
            priceRange: 1000,
            brands: []
        };
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadProducts();
        this.setupFilters();
    }

    setupEventListeners() {
        // Category filter
        document.getElementById('category-filter').addEventListener('change', (e) => {
            this.filters.category = e.target.value;
            this.applyFilters();
        });

        // Sort by
        document.getElementById('sort-by').addEventListener('change', (e) => {
            this.sortProducts(e.target.value);
        });

        // Price range
        document.getElementById('price-range').addEventListener('input', (e) => {
            document.getElementById('max-price').textContent = e.target.value;
            this.filters.priceRange = parseInt(e.target.value);
        });

        // Brand filters
        document.querySelectorAll('input[name="brand"]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                if (e.target.checked) {
                    this.filters.brands.push(e.target.value);
                } else {
                    this.filters.brands = this.filters.brands.filter(brand => brand !== e.target.value);
                }
            });
        });

        // Apply filters
        document.getElementById('apply-filters').addEventListener('click', () => {
            this.applyFilters();
        });

        // Pagination
        document.getElementById('prev-page').addEventListener('click', () => {
            if (this.currentPage > 1) {
                this.currentPage--;
                this.loadProducts();
            }
        });

        document.getElementById('next-page').addEventListener('click', () => {
            this.currentPage++;
            this.loadProducts();
        });
    }

    setupFilters() {
        // Mobile filter toggle
        const filterToggle = document.createElement('button');
        filterToggle.textContent = 'Filters';
        filterToggle.className = 'touch-button secondary';
        filterToggle.style.marginBottom = '15px';
        filterToggle.addEventListener('click', () => {
            document.getElementById('filters-sidebar').classList.toggle('active');
        });

        document.querySelector('.page-header').appendChild(filterToggle);
    }

    async loadProducts() {
        // Mock products data - in real app, this would be an API call
        const mockProducts = this.generateMockProducts(32);
        
        // Apply filters and pagination
        let filteredProducts = this.filterProducts(mockProducts);
        const totalPages = Math.ceil(filteredProducts.length / this.productsPerPage);
        
        // Paginate
        const startIndex = (this.currentPage - 1) * this.productsPerPage;
        const paginatedProducts = filteredProducts.slice(startIndex, startIndex + this.productsPerPage);
        
        this.renderProducts(paginatedProducts);
        this.updatePagination(totalPages);
    }

    filterProducts(products) {
        return products.filter(product => {
            // Category filter
            if (this.filters.category && product.category !== this.filters.category) {
                return false;
            }
            
            // Price filter
            if (product.price > this.filters.priceRange) {
                return false;
            }
            
            // Brand filter
            if (this.filters.brands.length > 0 && !this.filters.brands.includes(product.brand)) {
                return false;
            }
            
            return true;
        });
    }

    sortProducts(sortBy) {
        // Implementation for sorting products
        console.log('Sorting by:', sortBy);
        this.loadProducts();
    }

    renderProducts(products) {
        const productGrid = document.getElementById('product-grid');
        productGrid.innerHTML = '';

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
            <div class="product-brand">${product.brand}</div>
            <div class="product-price">$${product.price}</div>
            <button class="touch-button add-to-cart" data-id="${product.id}">
                Add to Cart
            </button>
        `;

        // Add click event to navigate to product detail
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('add-to-cart')) {
                window.location.href = `product-detail.html?id=${product.id}`;
            }
        });

        // Add to cart functionality
        const addButton = card.querySelector('.add-to-cart');
        addButton.addEventListener('click', (e) => {
            e.stopPropagation();
            this.addToCart(product);
        });

        return card;
    }

    addToCart(product) {
        // Implementation for adding to cart
        console.log('Adding to cart:', product);
        // Update cart count
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            const currentCount = parseInt(cartCount.textContent) || 0;
            cartCount.textContent = currentCount + 1;
        }
    }

    updatePagination(totalPages) {
        document.getElementById('current-page').textContent = this.currentPage;
        document.getElementById('total-pages').textContent = totalPages;
        
        document.getElementById('prev-page').disabled = this.currentPage === 1;
        document.getElementById('next-page').disabled = this.currentPage === totalPages;
    }

    generateMockProducts(count) {
        const brands = ['apple', 'samsung', 'sony', 'lg', 'google'];
        const categories = ['smartphones', 'laptops', 'tablets', 'accessories'];
        
        return Array.from({ length: count }, (_, i) => ({
            id: i + 1,
            name: `Product ${i + 1}`,
            brand: brands[Math.floor(Math.random() * brands.length)],
            category: categories[Math.floor(Math.random() * categories.length)],
            price: Math.floor(Math.random() * 900) + 100,
            image: `../images/products/product-${(i % 8) + 1}.jpg`
        }));
    }
}

// Initialize products page
document.addEventListener('DOMContentLoaded', () => {
    new ProductsPage();
});