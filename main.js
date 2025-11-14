// Delicious Bites - Complete JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // Set current year in footer
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Menu Data with unique images
    const menuData = [
        {
            id: 1,
            category: 'burgers',
            name: 'Zinger Burger',
            desc: 'Crispy chicken fillet with fresh lettuce and special mayo sauce',
            price: 450,
            img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
            popular: true
        },
        {
            id: 2,
            category: 'burgers',
            name: 'Beef Cheese Burger',
            desc: 'Juicy beef patty with melted cheese and fresh vegetables',
            price: 550,
            img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
            popular: true
        },
        {
            id: 3,
            category: 'burgers',
            name: 'Crispy Chicken Burger',
            desc: 'Spicy crispy chicken with fresh veggies and special sauce',
            price: 480,
            img: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 4,
            category: 'burgers',
            name: 'Double Decker Burger',
            desc: 'Two beef patties with double cheese, bacon and special sauce',
            price: 700,
            img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 5,
            category: 'burgers',
            name: 'Fish Burger',
            desc: 'Crispy fish fillet with tangy tartar sauce and lettuce',
            price: 500,
            img: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 6,
            category: 'pizzas',
            name: 'Chicken Fajita Pizza',
            desc: 'Loaded with chicken, onions, capsicum and special fajita sauce',
            price: 1200,
            img: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=600&q=80',
            popular: true
        },
        {
            id: 7,
            category: 'pizzas',
            name: 'Pepperoni Pizza',
            desc: 'Classic pepperoni with extra cheese and tomato sauce',
            price: 1300,
            img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 8,
            category: 'pizzas',
            name: 'Veggie Lovers Pizza',
            desc: 'Mixed fresh veggies, olives, mushrooms and extra cheese',
            price: 1100,
            img: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 9,
            category: 'pizzas',
            name: 'BBQ Chicken Pizza',
            desc: 'Smoky BBQ chicken with onions and special BBQ sauce',
            price: 1250,
            img: 'https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 10,
            category: 'sides',
            name: 'Masala Fries',
            desc: 'Crispy golden fries with special Pakistani masala',
            price: 250,
            img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 11,
            category: 'sides',
            name: 'Cheese Fries',
            desc: 'Fries loaded with melted cheese and special sauce',
            price: 300,
            img: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 12,
            category: 'sides',
            name: 'Garlic Bread',
            desc: 'Freshly baked bread with buttery garlic and herbs',
            price: 280,
            img: 'https://images.unsplash.com/photo-1481070555726-e2fe8357725c?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 13,
            category: 'sides',
            name: 'Chicken Nuggets (6 pcs)',
            desc: 'Crispy chicken nuggets served with your choice of dip',
            price: 400,
            img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 14,
            category: 'drinks',
            name: 'Cold Drink (500ml)',
            desc: 'Pepsi, Coke or Sprite - your choice of refreshing drink',
            price: 120,
            img: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 15,
            category: 'drinks',
            name: 'Fresh Juice',
            desc: 'Freshly squeezed orange or mango juice',
            price: 250,
            img: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 16,
            category: 'drinks',
            name: 'Mineral Water',
            desc: 'Pure bottled mineral water 500ml',
            price: 100,
            img: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 17,
            category: 'drinks',
            name: 'Milkshake',
            desc: 'Creamy vanilla or chocolate milkshake',
            price: 350,
            img: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 18,
            category: 'desserts',
            name: 'Chocolate Lava Cake',
            desc: 'Warm chocolate cake with molten center, served with ice cream',
            price: 600,
            img: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 19,
            category: 'desserts',
            name: 'Ice Cream Cup',
            desc: 'Vanilla or chocolate ice cream in a cup',
            price: 300,
            img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80'
        },
        {
            id: 20,
            category: 'desserts',
            name: 'Brownie with Ice Cream',
            desc: 'Warm chocolate brownie topped with vanilla ice cream',
            price: 550,
            img: 'https://images.unsplash.com/photo-1563729782294-d2d51fa9d8c9?auto=format&fit=crop&w=600&q=80'
        }
    ];

    // DOM Elements
    const menuGrid = document.getElementById('menu-grid');
    const homeCards = document.getElementById('home-cards');
    const modal = document.getElementById('itemModal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalPrice = document.getElementById('modal-price');
    const modalQty = document.getElementById('modal-qty');
    const modalOrderBtn = document.getElementById('modal-order');
    const qtyPlus = document.getElementById('qty-plus');
    const qtyMinus = document.getElementById('qty-minus');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartItemsEl = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');
    const headerCartCount = document.getElementById('header-cart-count');
    const viewCartBtn = document.getElementById('viewCartBtn');
    const closeCartBtn = document.querySelector('.close-cart');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const cartEmpty = document.getElementById('cart-empty');
    const contactForm = document.getElementById('contactForm');
    const responseMsg = document.getElementById('responseMsg');
    const headerOrderBtn = document.getElementById('headerOrderBtn');

    // Cart array
    let cart = JSON.parse(localStorage.getItem('deliciousBitesCart')) || [];

    // Initialize the application
    function init() {
        renderMenuGrid('all');
        renderHomePreview();
        setupEventListeners();
        renderCart();
        
        // Add credits to footer
        addCreditsToFooter();
    }

    // Add credits to footer
    function addCreditsToFooter() {
        const footerBottom = document.querySelector('.footer-bottom');
        if (footerBottom && !footerBottom.querySelector('.credits')) {
            const credits = document.createElement('p');
            credits.className = 'credits';
            credits.innerHTML = 'Made by Muhammad Saleh, Asadulah, and Tayab Khan';
            credits.style.marginTop = '10px';
            credits.style.fontSize = '0.9rem';
            credits.style.opacity = '0.8';
            credits.style.color = 'rgba(255,255,255,0.8)';
            footerBottom.appendChild(credits);
        }
    }

    // Render menu grid
    function renderMenuGrid(filter = 'all') {
        if (!menuGrid) return;
        
        menuGrid.innerHTML = '';
        const items = filter === 'all' ? menuData : menuData.filter(item => item.category === filter);
        
        if (items.length === 0) {
            menuGrid.innerHTML = '<div class="no-items"><i class="fas fa-utensils"></i><p>No items found in this category</p></div>';
            return;
        }

        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <img src="${item.img}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80'">
                <div class="card-body">
                    <h4>${item.name}</h4>
                    <p class="small">${item.desc}</p>
                    <p class="price">₨ ${item.price.toFixed(0)}</p>
                    <button class="btn primary order-btn" data-id="${item.id}">
                        <i class="fas fa-cart-plus"></i> Order Now
                    </button>
                </div>
            `;
            menuGrid.appendChild(card);
        });
    }

    // Render home preview
    function renderHomePreview() {
        if (!homeCards) return;
        
        homeCards.innerHTML = '';
        const popularItems = menuData.filter(item => item.popular).slice(0, 4);
        
        popularItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <img src="${item.img}" alt="${item.name}">
                <div class="card-body">
                    <h4>${item.name}</h4>
                    <p class="small">${item.desc}</p>
                    <p class="price">₨ ${item.price.toFixed(0)}</p>
                </div>
            `;
            homeCards.appendChild(card);
        });
    }

    // Setup event listeners
    function setupEventListeners() {
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const category = btn.dataset.cat;
                renderMenuGrid(category === 'all' ? 'all' : category);
            });
        });

        // Order buttons
        document.addEventListener('click', e => {
            if (e.target.classList.contains('order-btn') || e.target.closest('.order-btn')) {
                const btn = e.target.classList.contains('order-btn') ? e.target : e.target.closest('.order-btn');
                const id = parseInt(btn.dataset.id, 10);
                openItemModal(id);
            }
        });

        // Modal controls
        if (qtyPlus && qtyMinus) {
            qtyPlus.addEventListener('click', () => {
                modalQty.value = parseInt(modalQty.value) + 1;
            });

            qtyMinus.addEventListener('click', () => {
                if (modalQty.value > 1) {
                    modalQty.value = parseInt(modalQty.value) - 1;
                }
            });
        }

        // Add to cart from modal
        if (modalOrderBtn) {
            modalOrderBtn.addEventListener('click', addToCartFromModal);
        }

        // Close modal
        document.addEventListener('click', e => {
            if (e.target.classList.contains('close') || e.target === modal) {
                closeModal();
            }
        });

        // Cart controls
        if (viewCartBtn) {
            viewCartBtn.addEventListener('click', toggleCart);
        }

        if (closeCartBtn) {
            closeCartBtn.addEventListener('click', closeCart);
        }

        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', checkout);
        }

        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', clearCart);
        }

        // Header order button
        if (headerOrderBtn) {
            headerOrderBtn.addEventListener('click', () => {
                window.location.href = 'menu.html';
            });
        }

        // Contact form
        if (contactForm) {
            contactForm.addEventListener('submit', handleContactForm);
        }

        // Special offer buttons
        document.querySelectorAll('.special-card .btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                showNotification('Special offer added to cart!', 'success');
            });
        });
    }

    // Open item modal
    function openItemModal(id) {
        const item = menuData.find(x => x.id === id);
        if (!item || !modal) return;

        modalImg.src = item.img;
        modalTitle.textContent = item.name;
        modalDesc.textContent = item.desc;
        modalPrice.textContent = `₨ ${item.price.toFixed(0)}`;
        modalQty.value = 1;
        modalOrderBtn.dataset.id = id;

        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    // Close modal
    function closeModal() {
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    // Add to cart from modal
    function addToCartFromModal() {
        const id = parseInt(modalOrderBtn.dataset.id, 10);
        const quantity = parseInt(modalQty.value, 10) || 1;
        const item = menuData.find(x => x.id === id);
        
        if (!item) return;

        addToCart(item, quantity);
        closeModal();
        showNotification(`${item.name} added to cart!`, 'success');
    }

    // Add item to cart
    function addToCart(item, quantity = 1) {
        const existingItem = cart.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: quantity,
                image: item.img
            });
        }
        
        saveCart();
        renderCart();
    }

    // Remove item from cart
    function removeFromCart(index) {
        cart.splice(index, 1);
        saveCart();
        renderCart();
    }

    // Render cart - FIXED
    function renderCart() {
        if (!cartItemsEl || !cartTotalEl || !cartCount) return;

        cartItemsEl.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            if (cartEmpty) cartEmpty.style.display = 'flex';
            if (cartItemsEl) cartItemsEl.style.display = 'none';
        } else {
            if (cartEmpty) cartEmpty.style.display = 'none';
            if (cartItemsEl) cartItemsEl.style.display = 'block';

            cart.forEach((item, index) => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;

                const li = document.createElement('li');
                li.innerHTML = `
                    <div class="cart-item-info">
                        <strong>${item.name}</strong>
                        <span>₨ ${item.price.toFixed(0)} x ${item.quantity}</span>
                    </div>
                    <div class="cart-item-actions">
                        <span class="cart-item-total">₨ ${itemTotal.toFixed(0)}</span>
                        <button class="remove-btn" data-index="${index}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `;
                cartItemsEl.appendChild(li);
            });

            // Add event listeners to remove buttons
            document.querySelectorAll('.remove-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const index = parseInt(e.currentTarget.dataset.index, 10);
                    removeFromCart(index);
                });
            });
        }

        if (cartTotalEl) cartTotalEl.textContent = total.toFixed(0);
        
        // FIXED: Cart count properly updates
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCount) cartCount.textContent = totalItems;
        
        if (headerCartCount) {
            headerCartCount.textContent = totalItems;
        }
    }

    // Toggle cart sidebar - FIXED
    function toggleCart() {
        if (cartSidebar) {
            cartSidebar.classList.toggle('open');
            document.body.style.overflow = cartSidebar.classList.contains('open') ? 'hidden' : 'auto';
        }
    }

    // Close cart
    function closeCart() {
        if (cartSidebar) {
            cartSidebar.classList.remove('open');
            document.body.style.overflow = 'auto';
        }
    }

    // Checkout
    function checkout() {
        if (cart.length === 0) {
            showNotification('Your cart is empty!', 'error');
            return;
        }

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        showNotification(`Order placed successfully! ${itemCount} items - Total: ₨ ${total.toFixed(0)}`, 'success');
        
        // In a real app, you would send this data to your backend
        console.log('Order Details:', {
            items: cart,
            total: total,
            timestamp: new Date().toISOString()
        });

        clearCart();
        closeCart();
    }

    // Clear cart
    function clearCart() {
        if (cart.length === 0) return;
        
        if (confirm('Are you sure you want to clear your cart?')) {
            cart = [];
            saveCart();
            renderCart();
            showNotification('Cart cleared!', 'info');
        }
    }

    // Save cart to localStorage
    function saveCart() {
        localStorage.setItem('deliciousBitesCart', JSON.stringify(cart));
    }

    // Handle contact form
    function handleContactForm(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');

        // Simulate form submission
        setTimeout(() => {
            if (responseMsg) {
                responseMsg.textContent = `Thank you ${name}! Your message has been sent successfully. We'll get back to you within 24 hours.`;
                responseMsg.className = 'response-message success';
                responseMsg.style.display = 'block';
            }
            
            contactForm.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                if (responseMsg) {
                    responseMsg.style.display = 'none';
                }
            }, 5000);
        }, 1000);
    }

    // Show notification
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;

        // Add styles for notification
        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: white;
                    padding: 15px 20px;
                    border-radius: 10px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                    z-index: 10000;
                    transform: translateX(400px);
                    transition: transform 0.3s ease;
                    border-left: 4px solid #ff6a00;
                    max-width: 350px;
                }
                .notification.success {
                    border-left-color: #28a745;
                }
                .notification.error {
                    border-left-color: #dc3545;
                }
                .notification.info {
                    border-left-color: #17a2b8;
                }
                .notification.show {
                    transform: translateX(0);
                }
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .notification-content i {
                    font-size: 1.2rem;
                }
                .notification.success i { color: #28a745; }
                .notification.error i { color: #dc3545; }
                .notification.info i { color: #17a2b8; }
            `;
            document.head.appendChild(styles);
        }

        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);

        // Hide and remove notification after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Get notification icon based on type
    function getNotificationIcon(type) {
        switch (type) {
            case 'success': return 'check-circle';
            case 'error': return 'exclamation-circle';
            case 'info': return 'info-circle';
            default: return 'bell';
        }
    }

    // Initialize the app
    init();
});
// Add this to your existing main.js file

// Fix for mobile animations
function checkMobile() {
  return window.innerWidth <= 768;
}

// Ensure animations work on mobile
document.addEventListener('DOMContentLoaded', function() {
  // Force animations on mobile
  if (checkMobile()) {
    const animatedElements = document.querySelectorAll('.enter, .delay, .delay2, .delay3');
    animatedElements.forEach(el => {
      el.style.animationPlayState = 'running';
    });
  }
  
  // Fix for hero image animation on mobile
  const heroImg = document.querySelector('.hero-img');
  if (heroImg && checkMobile()) {
    heroImg.style.animation = 'float 4s ease-in-out infinite';
  }
  
  // Fix for floating badge animation on mobile
  const floatingBadge = document.querySelector('.floating-badge');
  if (floatingBadge && checkMobile()) {
    floatingBadge.style.animation = 'bounce 2s ease-in-out infinite';
  }
});

// Re-check on resize
window.addEventListener('resize', function() {
  if (checkMobile()) {
    const heroImg = document.querySelector('.hero-img');
    if (heroImg) {
      heroImg.style.animation = 'float 4s ease-in-out infinite';
    }
    
    const floatingBadge = document.querySelector('.floating-badge');
    if (floatingBadge) {
      floatingBadge.style.animation = 'bounce 2s ease-in-out infinite';
    }
  }
});