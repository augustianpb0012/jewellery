// Catalog functionality for product filtering and sorting
class ProductCatalog {
    constructor() {
        this.products = [];
        this.filteredProducts = [];
        this.currentFilters = {
            category: [],
            size: [],
            priceRange: [],
            material: []
        };
        this.currentSort = 'featured';
        this.productsPerPage = 9;
        this.currentPage = 1;
        
        this.initElements();
        this.initEventListeners();
        this.loadProducts();
    }
    
    initElements() {
        this.productGrid = document.querySelector('.products-grid');
        this.filterToggle = document.querySelector('.filter-toggle');
        this.filterOptions = document.querySelector('.filter-options');
        this.sortSelect = document.getElementById('sort');
        this.productCount = document.getElementById('product-count');
        this.loadMoreBtn = document.querySelector('.load-more-btn');
    }
    
    initEventListeners() {
        // Filter toggle
        if (this.filterToggle) {
            this.filterToggle.addEventListener('click', () => {
                this.toggleFilters();
            });
        }
        
        // Close filters when clicking outside
        document.addEventListener('click', (e) => {
            if (this.filterOptions && !this.filterOptions.contains(e.target) && 
                !this.filterToggle.contains(e.target)) {
                this.filterOptions.classList.remove('active');
            }
        });
        
        // Filter checkboxes
        if (this.filterOptions) {
            this.filterOptions.addEventListener('change', (e) => {
                if (e.target.type === 'checkbox') {
                    this.handleFilterChange(e.target);
                }
            });
        }
        
        // Sort select
        if (this.sortSelect) {
            this.sortSelect.addEventListener('change', (e) => {
                this.currentSort = e.target.value;
                this.applyFiltersAndSort();
            });
        }
        
        // Load more button
        if (this.loadMoreBtn) {
            this.loadMoreBtn.addEventListener('click', () => {
                this.loadMoreProducts();
            });
        }
    }
    
    loadProducts() {
        // Get all product cards from the DOM
        const productCards = document.querySelectorAll('.product-card');
        this.products = Array.from(productCards).map(card => {
            return {
                element: card,
                category: card.getAttribute('data-category'),
                price: parseFloat(card.getAttribute('data-price')),
                name: card.querySelector('h3').textContent,
                image: card.querySelector('img').src
            };
        });
        
        this.filteredProducts = [...this.products];
        this.updateProductCount();
        this.showProducts();
    }
    
    toggleFilters() {
        if (this.filterOptions) {
            this.filterOptions.classList.toggle('active');
        }
    }
    
    handleFilterChange(checkbox) {
        const filterType = this.getFilterType(checkbox);
        const value = checkbox.value;
        
        if (checkbox.checked) {
            if (!this.currentFilters[filterType].includes(value)) {
                this.currentFilters[filterType].push(value);
            }
        } else {
            this.currentFilters[filterType] = this.currentFilters[filterType].filter(
                item => item !== value
            );
        }
        
        this.currentPage = 1;
        this.applyFiltersAndSort();
    }
    
    getFilterType(checkbox) {
        const filterGroup = checkbox.closest('.filter-group');
        const heading = filterGroup.querySelector('h4').textContent.toLowerCase();
        
        if (heading.includes('category')) return 'category';
        if (heading.includes('size')) return 'size';
        if (heading.includes('price')) return 'priceRange';
        if (heading.includes('material')) return 'material';
        
        return 'category';
    }
    
    applyFiltersAndSort() {
        // Apply filters
        this.filteredProducts = this.products.filter(product => {
            return this.passesFilters(product);
        });
        
        // Apply sorting
        this.sortProducts();
        
        // Update display
        this.updateProductCount();
        this.showProducts();
    }
    
    passesFilters(product) {
        // Category filter
        if (this.currentFilters.category.length > 0 && 
            !this.currentFilters.category.includes(product.category)) {
            return false;
        }
        
        // Price range filter
        if (this.currentFilters.priceRange.length > 0) {
            const passesPrice = this.currentFilters.priceRange.some(range => {
                return this.isInPriceRange(product.price, range);
            });
            if (!passesPrice) return false;
        }
        
        // Material filter (for jewelry)
        if (this.currentFilters.material.length > 0) {
            const materialText = product.element.querySelector('.product-material');
            if (materialText) {
                const materialContent = materialText.textContent.toLowerCase();
                const passesMaterial = this.currentFilters.material.some(material => {
                    return materialContent.includes(material.toLowerCase());
                });
                if (!passesMaterial) return false;
            }
        }
        
        return true;
    }
    
    isInPriceRange(price, range) {
        switch (range) {
            case '0-50':
                return price < 50;
            case '50-100':
                return price >= 50 && price < 100;
            case '100-200':
            case '100-300':
                return price >= 100 && price < (range.includes('200') ? 200 : 300);
            case '200+':
                return price >= 200;
            case '300-500':
                return price >= 300 && price < 500;
            case '500+':
                return price >= 500;
            default:
                return true;
        }
    }
    
    sortProducts() {
        switch (this.currentSort) {
            case 'price-low':
                this.filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                this.filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                // For demo, products with "new" badge come first
                this.filteredProducts.sort((a, b) => {
                    const aHasNew = a.element.querySelector('.product-badge.new') !== null;
                    const bHasNew = b.element.querySelector('.product-badge.new') !== null;
                    if (aHasNew && !bHasNew) return -1;
                    if (!aHasNew && bHasNew) return 1;
                    return 0;
                });
                break;
            case 'popular':
                // For demo, shuffle the array
                this.filteredProducts.sort(() => Math.random() - 0.5);
                break;
            default: // featured
                // Keep original order
                break;
        }
    }
    
    showProducts() {
        // Hide all products first
        this.products.forEach(product => {
            product.element.style.display = 'none';
        });
        
        // Show filtered products for current page
        const startIndex = 0;
        const endIndex = this.currentPage * this.productsPerPage;
        const productsToShow = this.filteredProducts.slice(startIndex, endIndex);
        
        productsToShow.forEach(product => {
            product.element.style.display = 'block';
            product.element.classList.add('fade-in');
        });
        
        // Update load more button
        this.updateLoadMoreButton();
    }
    
    loadMoreProducts() {
        this.currentPage++;
        this.showProducts();
    }
    
    updateLoadMoreButton() {
        if (!this.loadMoreBtn) return;
        
        const totalShown = this.currentPage * this.productsPerPage;
        const hasMore = totalShown < this.filteredProducts.length;
        
        if (hasMore) {
            this.loadMoreBtn.style.display = 'block';
            const remaining = this.filteredProducts.length - totalShown;
            this.loadMoreBtn.textContent = `Load More Products (${remaining} remaining)`;
        } else {
            this.loadMoreBtn.style.display = 'none';
        }
    }
    
    updateProductCount() {
        if (this.productCount) {
            this.productCount.textContent = this.filteredProducts.length;
        }
    }
}

// Color option interactions
class ColorOptions {
    constructor() {
        this.initEventListeners();
    }
    
    initEventListeners() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('color-option')) {
                this.handleColorSelection(e.target);
            }
        });
    }
    
    handleColorSelection(colorOption) {
        const productCard = colorOption.closest('.product-card');
        const colorOptions = productCard.querySelectorAll('.color-option');
        
        // Remove active class from all color options
        colorOptions.forEach(option => {
            option.classList.remove('active');
            option.style.transform = 'scale(1)';
            option.style.borderWidth = '2px';
        });
        
        // Add active class to selected option
        colorOption.classList.add('active');
        colorOption.style.transform = 'scale(1.2)';
        colorOption.style.borderWidth = '3px';
        colorOption.style.borderColor = '#000';
        
        // Add visual feedback
        this.showColorFeedback(colorOption);
    }
    
    showColorFeedback(colorOption) {
        const productCard = colorOption.closest('.product-card');
        const productName = productCard.querySelector('h3');
        
        // Create temporary feedback element
        const feedback = document.createElement('div');
        feedback.textContent = 'Color selected!';
        feedback.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 4px;
            font-size: 0.8rem;
            z-index: 10;
            pointer-events: none;
        `;
        
        productCard.style.position = 'relative';
        productCard.appendChild(feedback);
        
        setTimeout(() => {
            if (feedback.parentNode) {
                feedback.parentNode.removeChild(feedback);
            }
        }, 1000);
    }
}

// Search functionality
class ProductSearch {
    constructor() {
        this.searchBtn = document.querySelector('.search-btn');
        this.initEventListeners();
    }
    
    initEventListeners() {
        if (this.searchBtn) {
            this.searchBtn.addEventListener('click', () => {
                this.showSearchModal();
            });
        }
    }
    
    showSearchModal() {
        const modal = document.createElement('div');
        modal.className = 'search-modal';
        modal.innerHTML = `
            <div class="search-overlay"></div>
            <div class="search-content">
                <div class="search-header">
                    <h3>Search Products</h3>
                    <button class="close-search">&times;</button>
                </div>
                <div class="search-input-container">
                    <input type="text" placeholder="Search for products..." class="search-input">
                    <button class="search-submit">Search</button>
                </div>
                <div class="search-suggestions">
                    <p>Popular searches:</p>
                    <div class="suggestion-tags">
                        <span class="suggestion-tag">Dresses</span>
                        <span class="suggestion-tag">Necklaces</span>
                        <span class="suggestion-tag">Blazers</span>
                        <span class="suggestion-tag">Earrings</span>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Focus on input
        const searchInput = modal.querySelector('.search-input');
        searchInput.focus();
        
        // Close modal functionality
        modal.querySelector('.close-search').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.querySelector('.search-overlay').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        // Add search modal styles
        this.addSearchModalStyles();
    }
    
    addSearchModalStyles() {
        if (!document.querySelector('#search-modal-styles')) {
            const styles = document.createElement('style');
            styles.id = 'search-modal-styles';
            styles.innerHTML = `
                .search-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    z-index: 2000;
                    display: flex;
                    align-items: flex-start;
                    justify-content: center;
                    padding-top: 10vh;
                }
                
                .search-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.5);
                }
                
                .search-content {
                    position: relative;
                    background: white;
                    border-radius: 10px;
                    width: 90%;
                    max-width: 500px;
                    padding: 2rem;
                }
                
                .search-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1.5rem;
                }
                
                .close-search {
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: #666;
                }
                
                .search-input-container {
                    display: flex;
                    gap: 0.5rem;
                    margin-bottom: 1.5rem;
                }
                
                .search-input {
                    flex: 1;
                    padding: 1rem;
                    border: 1px solid #ddd;
                    border-radius: 4px;
                    font-size: 1rem;
                    outline: none;
                }
                
                .search-input:focus {
                    border-color: #000;
                }
                
                .search-submit {
                    background: #000;
                    color: white;
                    border: none;
                    padding: 1rem 2rem;
                    border-radius: 4px;
                    cursor: pointer;
                    font-weight: 600;
                }
                
                .search-suggestions p {
                    margin-bottom: 0.5rem;
                    color: #666;
                }
                
                .suggestion-tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                }
                
                .suggestion-tag {
                    background: #f8f9fa;
                    padding: 0.3rem 0.8rem;
                    border-radius: 15px;
                    font-size: 0.9rem;
                    cursor: pointer;
                    transition: background 0.3s ease;
                }
                
                .suggestion-tag:hover {
                    background: #e9ecef;
                }
            `;
            document.head.appendChild(styles);
        }
    }
}

// Initialize catalog functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize catalog on catalog pages
    if (document.querySelector('.catalog-controls')) {
        new ProductCatalog();
        new ColorOptions();
        new ProductSearch();
    }
});

// Export for potential use in other scripts
window.ProductCatalog = ProductCatalog;
window.ColorOptions = ColorOptions;
window.ProductSearch = ProductSearch;