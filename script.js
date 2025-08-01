// Shopping Cart functionality
class ShoppingCart {
    constructor() {
        this.items = [];
        this.total = 0;
        this.cartCount = document.querySelector('.cart-count');
        this.cartSidebar = document.getElementById('cartSidebar');
        this.cartOverlay = document.getElementById('cartOverlay');
        this.cartItems = document.getElementById('cartItems');
        this.cartTotal = document.getElementById('cartTotal');
        
        this.initEventListeners();
    }
    
    initEventListeners() {
        // Cart button click
        document.querySelector('.cart-btn').addEventListener('click', () => {
            this.openCart();
        });
        
        // Close cart button
        document.querySelector('.close-cart').addEventListener('click', () => {
            this.closeCart();
        });
        
        // Cart overlay click
        this.cartOverlay.addEventListener('click', () => {
            this.closeCart();
        });
        
        // Add to cart buttons
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const productName = e.target.getAttribute('data-product');
                const price = parseFloat(e.target.getAttribute('data-price'));
                const productCard = e.target.closest('.product-card');
                const productImage = productCard.querySelector('img').src;
                const productTitle = productCard.querySelector('h3').textContent;
                
                this.addItem({
                    id: productName,
                    name: productTitle,
                    price: price,
                    image: productImage
                });
                
                // Add visual feedback
                this.showAddedToCartFeedback(e.target);
            });
        });
        
        // Newsletter form
        document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.querySelector('input').value;
            this.handleNewsletter(email);
        });
    }
    
    addItem(item) {
        const existingItem = this.items.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({ ...item, quantity: 1 });
        }
        
        this.updateCart();
    }
    
    removeItem(itemId) {
        this.items = this.items.filter(item => item.id !== itemId);
        this.updateCart();
    }
    
    updateCart() {
        // Update cart count
        const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
        this.cartCount.textContent = totalItems;
        
        // Update total
        this.total = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        this.cartTotal.textContent = this.total.toFixed(2);
        
        // Update cart items display
        this.renderCartItems();
    }
    
    renderCartItems() {
        if (this.items.length === 0) {
            this.cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            return;
        }
        
        this.cartItems.innerHTML = this.items.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity}</p>
                    <button class="remove-item" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `).join('');
        
        // Add remove item event listeners
        this.cartItems.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', (e) => {
                const itemId = e.target.getAttribute('data-id');
                this.removeItem(itemId);
            });
        });
    }
    
    openCart() {
        this.cartSidebar.classList.add('open');
        this.cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    closeCart() {
        this.cartSidebar.classList.remove('open');
        this.cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    showAddedToCartFeedback(button) {
        const originalText = button.textContent;
        button.textContent = 'Added!';
        button.style.background = '#28a745';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
        }, 1500);
    }
    
    handleNewsletter(email) {
        const form = document.querySelector('.newsletter-form');
        const button = form.querySelector('button');
        const input = form.querySelector('input');
        
        button.textContent = 'Subscribed!';
        button.style.background = '#28a745';
        input.value = '';
        
        setTimeout(() => {
            button.textContent = 'Subscribe';
            button.style.background = '';
        }, 2000);
    }
}

// Mobile Menu functionality
class MobileMenu {
    constructor() {
        this.toggle = document.querySelector('.mobile-menu-toggle');
        this.nav = document.querySelector('.nav');
        this.isOpen = false;
        
        this.initEventListeners();
    }
    
    initEventListeners() {
        this.toggle.addEventListener('click', () => {
            this.toggleMenu();
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isOpen && !this.toggle.contains(e.target) && !this.nav.contains(e.target)) {
                this.closeMenu();
            }
        });
    }
    
    toggleMenu() {
        if (this.isOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    }
    
    openMenu() {
        this.nav.style.display = 'block';
        this.nav.style.position = 'fixed';
        this.nav.style.top = '80px';
        this.nav.style.left = '0';
        this.nav.style.right = '0';
        this.nav.style.background = 'white';
        this.nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        this.nav.style.padding = '2rem';
        this.nav.style.zIndex = '999';
        
        this.nav.querySelector('.nav-list').style.flexDirection = 'column';
        this.nav.querySelector('.nav-list').style.gap = '1rem';
        
        this.animateToggle(true);
        this.isOpen = true;
    }
    
    closeMenu() {
        this.nav.style.display = 'none';
        this.animateToggle(false);
        this.isOpen = false;
    }
    
    animateToggle(open) {
        const spans = this.toggle.querySelectorAll('span');
        
        if (open) {
            spans[0].style.transform = 'rotate(-45deg) translate(-6px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(45deg) translate(-6px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }
}

// Smooth scrolling for navigation links
class SmoothScroll {
    constructor() {
        this.initEventListeners();
    }
    
    initEventListeners() {
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Scroll animations
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, this.observerOptions);
        
        this.observeElements();
    }
    
    observeElements() {
        const elementsToAnimate = document.querySelectorAll('.category-card, .product-card, .section-title');
        elementsToAnimate.forEach(el => {
            this.observer.observe(el);
        });
    }
}

// Header scroll effect
class HeaderEffects {
    constructor() {
        this.header = document.querySelector('.header');
        this.initScrollEffect();
    }
    
    initScrollEffect() {
        let lastScroll = 0;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                this.header.style.background = 'rgba(255, 255, 255, 0.95)';
                this.header.style.backdropFilter = 'blur(10px)';
            } else {
                this.header.style.background = '#fff';
                this.header.style.backdropFilter = 'none';
            }
            
            // Hide header on scroll down, show on scroll up
            if (currentScroll > lastScroll && currentScroll > 200) {
                this.header.style.transform = 'translateY(-100%)';
            } else {
                this.header.style.transform = 'translateY(0)';
            }
            
            lastScroll = currentScroll;
        });
    }
}

// Product quick view functionality
class QuickView {
    constructor() {
        this.initEventListeners();
    }
    
    initEventListeners() {
        document.querySelectorAll('.quick-view').forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const productCard = e.target.closest('.product-card');
                this.showQuickView(productCard);
            });
        });
    }
    
    showQuickView(productCard) {
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = productCard.querySelector('.product-price').textContent;
        const productImage = productCard.querySelector('img').src;
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'quick-view-modal';
        modal.innerHTML = `
            <div class="quick-view-overlay"></div>
            <div class="quick-view-content">
                <button class="close-quick-view">&times;</button>
                <div class="quick-view-product">
                    <div class="quick-view-image">
                        <img src="${productImage}" alt="${productName}">
                    </div>
                    <div class="quick-view-info">
                        <h3>${productName}</h3>
                        <p class="quick-view-price">${productPrice}</p>
                        <div class="size-selector">
                            <label>Size:</label>
                            <select>
                                <option>XS</option>
                                <option>S</option>
                                <option selected>M</option>
                                <option>L</option>
                                <option>XL</option>
                            </select>
                        </div>
                        <button class="add-to-cart-modal">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal functionality
        modal.querySelector('.close-quick-view').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.querySelector('.quick-view-overlay').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        // Add styles for modal
        this.addModalStyles();
    }
    
    addModalStyles() {
        if (!document.querySelector('#quick-view-styles')) {
            const styles = document.createElement('style');
            styles.id = 'quick-view-styles';
            styles.innerHTML = `
                .quick-view-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    z-index: 2000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .quick-view-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.8);
                }
                
                .quick-view-content {
                    position: relative;
                    background: white;
                    border-radius: 10px;
                    max-width: 800px;
                    width: 90%;
                    max-height: 90vh;
                    overflow-y: auto;
                }
                
                .close-quick-view {
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    background: none;
                    border: none;
                    font-size: 2rem;
                    cursor: pointer;
                    z-index: 1;
                    color: #666;
                }
                
                .quick-view-product {
                    display: flex;
                    padding: 2rem;
                    gap: 2rem;
                }
                
                .quick-view-image {
                    flex: 1;
                }
                
                .quick-view-image img {
                    width: 100%;
                    height: 400px;
                    object-fit: cover;
                    border-radius: 8px;
                }
                
                .quick-view-info {
                    flex: 1;
                    padding: 1rem 0;
                }
                
                .quick-view-info h3 {
                    font-size: 1.8rem;
                    margin-bottom: 1rem;
                }
                
                .quick-view-price {
                    font-size: 1.5rem;
                    font-weight: 600;
                    color: #000;
                    margin-bottom: 2rem;
                }
                
                .size-selector {
                    margin-bottom: 2rem;
                }
                
                .size-selector label {
                    display: block;
                    margin-bottom: 0.5rem;
                    font-weight: 600;
                }
                
                .size-selector select {
                    width: 100%;
                    padding: 0.8rem;
                    border: 1px solid #ddd;
                    border-radius: 4px;
                    font-size: 1rem;
                }
                
                .add-to-cart-modal {
                    width: 100%;
                    background: #000;
                    color: white;
                    border: none;
                    padding: 1rem;
                    font-size: 1.1rem;
                    font-weight: 600;
                    cursor: pointer;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    transition: background 0.3s ease;
                }
                
                .add-to-cart-modal:hover {
                    background: #333;
                }
                
                @media (max-width: 768px) {
                    .quick-view-product {
                        flex-direction: column;
                        padding: 1rem;
                    }
                }
            `;
            document.head.appendChild(styles);
        }
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ShoppingCart();
    new MobileMenu();
    new SmoothScroll();
    new ScrollAnimations();
    new HeaderEffects();
    new QuickView();
    
    // Add loading animation
    document.body.classList.add('fade-in');
    
    // Preload images for better performance
    const images = [
        'https://images.unsplash.com/photo-1544441893-675973e31985?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});

// Add some utility functions
const utils = {
    // Format currency
    formatCurrency: (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    },
    
    // Debounce function for performance
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Show notification
    showNotification: (message, type = 'success') => {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#28a745' : '#dc3545'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 5px;
            z-index: 3000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
};