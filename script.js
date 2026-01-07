// Product Data
const products = [
    { 
        id: 1, 
        name: "Smartphone X-Pro Max", 
        price: 8999000, 
        originalPrice: 9999000,
        category: "smartphone", 
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80", 
        rating: 4.5,
        featured: true,
        promotion: true
    },
    { 
        id: 2, 
        name: "Laptop UltraBook Pro", 
        price: 15499000, 
        originalPrice: 17499000,
        category: "laptop", 
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80", 
        rating: 4,
        featured: true,
        promotion: true
    },
    { 
        id: 3, 
        name: "Wireless Headphone Premium", 
        price: 2299000, 
        originalPrice: 2999000,
        category: "accessories", 
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", 
        rating: 5,
        featured: true,
        promotion: false
    },
    { 
        id: 4, 
        name: "Smart Watch Series 5", 
        price: 3599000, 
        originalPrice: 3999000,
        category: "accessories", 
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", 
        rating: 4.5,
        featured: true,
        promotion: true
    },
    { 
        id: 5, 
        name: "Smart TV 4K 55 inch", 
        price: 8999000, 
        originalPrice: 10999000,
        category: "tv", 
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", 
        rating: 4,
        featured: false,
        promotion: true
    },
    { 
        id: 6, 
        name: "Tablet Pro 10.5 inch", 
        price: 5999000, 
        originalPrice: 6999000,
        category: "smartphone", 
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", 
        rating: 4,
        featured: false,
        promotion: false
    },
    { 
        id: 7, 
        name: "Gaming Laptop RTX 4070", 
        price: 24999000, 
        originalPrice: 27999000,
        category: "gaming", 
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1168&q=80", 
        rating: 5,
        featured: false,
        promotion: true
    },
    { 
        id: 8, 
        name: "Smart Speaker AI", 
        price: 1299000, 
        originalPrice: 1599000,
        category: "smart-home", 
        image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", 
        rating: 4,
        featured: false,
        promotion: false
    },
    { 
        id: 9, 
        name: "Wireless Earbuds Pro", 
        price: 1899000, 
        originalPrice: 2499000,
        category: "accessories", 
        image: "https://images.unsplash.com/photo-1590658165737-15a047b8b5e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", 
        rating: 4.5,
        featured: false,
        promotion: true
    },
    { 
        id: 10, 
        name: "Smart Home Camera", 
        price: 899000, 
        originalPrice: 1199000,
        category: "smart-home", 
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", 
        rating: 4,
        featured: false,
        promotion: true
    },
    { 
        id: 11, 
        name: "Gaming Console X9", 
        price: 7999000, 
        originalPrice: 8999000,
        category: "gaming", 
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", 
        rating: 5,
        featured: false,
        promotion: false
    },
    { 
        id: 12, 
        name: "Smartphone Mid Range", 
        price: 3999000, 
        originalPrice: 4999000,
        category: "smartphone", 
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80", 
        rating: 4,
        featured: false,
        promotion: true
    }
];

// Application State
let cart = [];
let currentCategory = 'all';
let isSearching = false;
let currentSearchQuery = '';
let chatHistory = [];
let unreadMessages = 0;

// DOM Elements
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items-container');
const emptyCartMessage = document.getElementById('empty-cart-message');
const cartSummary = document.getElementById('cart-summary');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTotal = document.getElementById('cart-total');
const cartTotalItems = document.getElementById('cart-total-items');
const checkoutButton = document.getElementById('checkout-button');
const featuredProductsGrid = document.getElementById('featured-products-grid');
const allProductsGrid = document.getElementById('all-products-grid');
const categoryProductsGrid = document.getElementById('category-products-grid');
const promotionProductsGrid = document.getElementById('promotion-products-grid');
const chatMessagesContainer = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendMessageButton = document.getElementById('send-message');
const chatToggleButton = document.getElementById('chat-toggle-button');
const chatModal = document.getElementById('chat-modal');
const searchInput = document.getElementById('search-input');
const searchResultsHeader = document.getElementById('search-results-header');
const searchQuery = document.getElementById('search-query');
const allProductsTitle = document.getElementById('all-products-title');
const whatsappBtn = document.getElementById('whatsapp-btn');

// Format Rupiah
function formatRupiah(amount) {
    return 'Rp ' + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Generate Rating Stars
function generateRatingStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Render Product
function renderProduct(product, gridElement) {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    
    const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
    
    productCard.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${product.promotion && product.originalPrice ? `<div style="position: absolute; top: 10px; right: 10px; background-color: var(--primary-pink); color: white; padding: 5px 10px; border-radius: 5px; font-weight: bold;">${discount}% OFF</div>` : ''}
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-rating">
                ${generateRatingStars(product.rating)}
            </div>
            <div class="product-price">
                ${product.originalPrice ? `<span class="original-price">${formatRupiah(product.originalPrice)}</span>` : ''}
                ${formatRupiah(product.price)}
            </div>
            <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
    `;
    
    gridElement.appendChild(productCard);
}

// Render All Products
function renderAllProducts() {
    // Featured Products
    featuredProductsGrid.innerHTML = '';
    products.filter(p => p.featured).forEach(product => {
        renderProduct(product, featuredProductsGrid);
    });
    
    // All Products
    allProductsGrid.innerHTML = '';
    products.forEach(product => {
        renderProduct(product, allProductsGrid);
    });
    
    // Category Products (default all)
    categoryProductsGrid.innerHTML = '';
    products.forEach(product => {
        renderProduct(product, categoryProductsGrid);
    });
    
    // Promotion Products
    promotionProductsGrid.innerHTML = '';
    products.filter(p => p.promotion).forEach(product => {
        renderProduct(product, promotionProductsGrid);
    });
    
    // Attach event listeners to add to cart buttons
    attachAddToCartListeners();
}

// Filter Products by Category
function filterProducts(category) {
    currentCategory = category;
    showPage('categories');
    
    categoryProductsGrid.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    if (filteredProducts.length === 0) {
        categoryProductsGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 40px;">No products in this category.</p>';
    } else {
        filteredProducts.forEach(product => {
            renderProduct(product, categoryProductsGrid);
        });
        attachAddToCartListeners();
    }
}

// Function to search products
function searchProducts(query) {
    if (!query.trim()) {
        return products;
    }
    
    const searchTerm = query.toLowerCase().trim();
    
    return products.filter(product => {
        // Search by product name
        const nameMatch = product.name.toLowerCase().includes(searchTerm);
        
        // Search by category
        const categoryMatch = product.category.toLowerCase().includes(searchTerm);
        
        // Search by keywords in description (simulation)
        const keywords = {
            'smartphone': ['phone', 'mobile', 'cellphone'],
            'laptop': ['notebook', 'computer', 'pc'],
            'accessories': ['headphone', 'earphone', 'headset', 'watch'],
            'tv': ['television', 'audio', 'speaker', 'sound'],
            'gaming': ['game', 'console'],
            'smart-home': ['smart home', 'camera']
        };
        
        let keywordMatch = false;
        for (const [category, keywordList] of Object.entries(keywords)) {
            if (keywordList.some(keyword => searchTerm.includes(keyword))) {
                keywordMatch = product.category === category;
                if (keywordMatch) break;
            }
        }
        
        return nameMatch || categoryMatch || keywordMatch;
    });
}

// Function to display search results
function displaySearchResults(query) {
    if (!query.trim()) {
        clearSearch();
        return;
    }
    
    isSearching = true;
    currentSearchQuery = query;
    
    // Show search header
    searchResultsHeader.style.display = 'flex';
    allProductsTitle.style.display = 'none';
    searchQuery.textContent = query;
    
    // Get search results
    const results = searchProducts(query);
    
    // Render search results
    allProductsGrid.innerHTML = '';
    
    if (results.length === 0) {
        allProductsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px;">
                <i class="fas fa-search" style="font-size: 60px; color: var(--light-pink); margin-bottom: 20px;"></i>
                <h3 style="color: var(--primary-pink); margin-bottom: 10px;">No products found</h3>
                <p>No products match your search "<strong>${query}</strong>"</p>
                <button class="cta-button" onclick="clearSearch()" style="margin-top: 20px;">Show All Products</button>
            </div>
        `;
    } else {
        results.forEach(product => {
            renderProduct(product, allProductsGrid);
        });
        attachAddToCartListeners();
    }
    
    // Scroll to products section
    showPage('products');
}

// Function to clear search
function clearSearch() {
    isSearching = false;
    currentSearchQuery = '';
    searchInput.value = '';
    
    // Hide search header
    searchResultsHeader.style.display = 'none';
    allProductsTitle.style.display = 'block';
    
    // Render all products
    allProductsGrid.innerHTML = '';
    products.forEach(product => {
        renderProduct(product, allProductsGrid);
    });
    attachAddToCartListeners();
}

// Update Cart
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartTotalItems.textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;
    
    // Render items in cart
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        emptyCartMessage.style.display = 'block';
        cartSummary.style.display = 'none';
        checkoutButton.disabled = true;
    } else {
        emptyCartMessage.style.display = 'none';
        cartSummary.style.display = 'block';
        checkoutButton.disabled = false;
        
        let subtotal = 0;
        
        cart.forEach(item => {
            const product = products.find(p => p.id === item.id);
            const itemTotal = product.price * item.quantity;
            subtotal += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${product.name}</div>
                    <div class="cart-item-price">${formatRupiah(product.price)}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" data-id="${product.id}" data-action="decrease">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" data-id="${product.id}" data-action="increase">+</button>
                </div>
                <div class="cart-item-total">${formatRupiah(itemTotal)}</div>
            `;
            
            cartItemsContainer.appendChild(cartItem);
        });
        
        // Update summary
        const shipping = 15000;
        const total = subtotal + shipping;
        
        cartSubtotal.textContent = formatRupiah(subtotal);
        cartTotal.textContent = formatRupiah(total);
        
        // Attach quantity button listeners
        attachQuantityButtonListeners();
    }
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }
    
    updateCart();
    
    // Show notification
    showNotification(`${product.name} has been added to cart!`);
}

// Update Cart Item Quantity
function updateCartItemQuantity(productId, action) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex === -1) return;
    
    if (action === 'increase') {
        cart[itemIndex].quantity += 1;
    } else if (action === 'decrease') {
        if (cart[itemIndex].quantity > 1) {
            cart[itemIndex].quantity -= 1;
        } else {
            // Remove item if quantity becomes 0
            cart.splice(itemIndex, 1);
        }
    }
    
    updateCart();
}

// Checkout
function checkout() {
    if (cart.length === 0) return;
    
    const total = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product.price * item.quantity);
    }, 0) + 15000; // Add shipping
    
    const orderDetails = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        return `${product.name} (${item.quantity} x ${formatRupiah(product.price)})`;
    }).join('\n');
    
    alert(`Checkout Successful!\n\nYour Order:\n${orderDetails}\n\nTotal: ${formatRupiah(total)}\n\nThank you for shopping at ElectroZone Indonesia!`);
    
    // Clear cart
    cart = [];
    updateCart();
    
    // Close cart modal
    closeModal('cart-modal');
}

// Live Chat Functions
function formatTime() {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
}

function addChatMessage(sender, message) {
    const time = formatTime();
    
    // Add to full chat modal
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'message-bubble';
    bubbleDiv.textContent = message;
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = time;
    
    messageDiv.appendChild(bubbleDiv);
    messageDiv.appendChild(timeDiv);
    chatMessagesContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    
    // Save to chat history
    chatHistory.push({
        sender,
        message,
        time,
        timestamp: new Date().getTime()
    });
    
    // Limit chat history
    if (chatHistory.length > 50) {
        chatHistory = chatHistory.slice(-50);
    }
}

function sendChatMessage() {
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    // Add user message
    addChatMessage('user', message);
    
    // Clear input
    chatInput.value = '';
    
    // Simulate bot response after delay
    setTimeout(() => {
        let response = '';
        
        if (message.toLowerCase().includes('price') || message.toLowerCase().includes('cost')) {
            response = 'We offer the best prices for all electronic products. Please check the products or promotions page to see detailed prices. Or chat directly with Queency via WhatsApp for price consultation!';
        } else if (message.toLowerCase().includes('shipping') || message.toLowerCase().includes('delivery')) {
            response = 'We provide shipping throughout Indonesia with a fee of Rp 15,000. Orders will be processed within 1-2 business days. For more shipping information, contact Queency on WhatsApp!';
        } else if (message.toLowerCase().includes('warranty') || message.toLowerCase().includes('guarantee')) {
            response = 'All our products come with a 1-year official factory warranty. For warranty claims, please contact our customer service via WhatsApp with Queency.';
        } else if (message.toLowerCase().includes('promo') || message.toLowerCase().includes('discount')) {
            response = 'We have various attractive promotions! Please visit the Promotions page to see products with the best discounts. Or ask Queency directly for special promotions!';
        } else if (message.toLowerCase().includes('queency') || message.toLowerCase().includes('whatsapp')) {
            response = 'Queency is our Customer Service ready to help via WhatsApp. Click the "Chat with Queency" button above to connect directly!';
        } else if (message.toLowerCase().includes('address') || message.toLowerCase().includes('location')) {
            response = 'We are located at Jl. Teknologi No. 123, Jakarta. You can also visit our physical store there. For more information, contact Queency via WhatsApp.';
        } else if (message.toLowerCase().includes('hour') || message.toLowerCase().includes('open')) {
            response = 'We are open every day from 08:00 to 22:00 WIB. Queency is ready to serve via WhatsApp during business hours.';
        } else if (message.toLowerCase().includes('thank') || message.toLowerCase().includes('thanks')) {
            response = 'You are welcome! Is there anything else we can help with? Or chat directly with Queency via WhatsApp for further assistance.';
        } else if (message.toLowerCase().includes('help') || message.toLowerCase().includes('assistance')) {
            response = 'I am here to help! You can ask about prices, shipping, warranty, promotions, or other information. For personal assistance, contact Queency via WhatsApp.';
        } else {
            response = 'Thank you for your message. For more specific questions, please contact Queency (our Customer Service) via WhatsApp. Click the "Chat with Queency" button above!';
        }
        
        addChatMessage('bot', response);
    }, 1000 + Math.random() * 1000);
}

function quickQuestion(question) {
    // Add user message
    addChatMessage('user', question);
    
    // Simulate bot response after delay
    setTimeout(() => {
        let response = '';
        
        if (question === 'Product prices') {
            response = 'We offer competitive prices for all products. Please visit the products page to see detailed prices for each item. Want special price consultation? Chat directly with Queency via WhatsApp!';
        } else if (question === 'Shipping') {
            response = 'Shipping throughout Indonesia with a fee of Rp 15,000. Estimated time: 1-2 business days for Java, 3-5 days for outside Java. For special shipping information, contact Queency on WhatsApp.';
        } else if (question === 'Warranty') {
            response = '1-year official warranty for all products. Bring the product and invoice to the nearest service center for warranty claims. Need help with warranty claims? Contact Queency via WhatsApp!';
        } else if (question === 'Promotions') {
            response = 'Check the Promotions page for products with special discounts. Also free shipping promotions for purchases above Rp 500,000! Want to know the latest promotions? Ask Queency directly via WhatsApp!';
        }
        
        addChatMessage('bot', response);
    }, 800);
}

function openWhatsApp() {
    const message = "Hello Queency (ElectroZone), I want to ask about products";
    const url = `https://wa.me/6282155110740?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    closeModal('chat-modal');
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--primary-pink);
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease-out;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Countdown Timer
function updateCountdown() {
    // Set target date to 7 days from now
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);
    
    const now = new Date().getTime();
    const distance = targetDate - now;
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    
    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById('countdown').innerHTML = "Promotion has ended!";
    }
}

// Attach Event Listeners
function attachAddToCartListeners() {
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

function attachQuantityButtonListeners() {
    document.querySelectorAll('.quantity-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const action = this.getAttribute('data-action');
            updateCartItemQuantity(productId, action);
        });
    });
}

// Initialize Chat
function initializeChat() {
    // Add welcome message
    addChatMessage('bot', 'Hello! Welcome to ElectroZone Indonesia. I am ready to help you. Please choose quick questions below or ask Queency (our Customer Service) directly via WhatsApp!');
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Render products
    renderAllProducts();
    
    // Update cart
    updateCart();
    
    // Initialize chat
    initializeChat();
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            showPage(pageId);
        });
    });
    
    // Search form
    document.getElementById('search-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            displaySearchResults(searchTerm);
        }
    });
    
    // Cart icon
    document.getElementById('cart-icon').addEventListener('click', function() {
        openModal('cart-modal');
    });
    
    // Chat toggle button
    chatToggleButton.addEventListener('click', function() {
        openModal('chat-modal');
    });
    
    // Close modals
    document.getElementById('close-cart').addEventListener('click', function() {
        closeModal('cart-modal');
    });
    
    document.getElementById('close-chat').addEventListener('click', function() {
        closeModal('chat-modal');
    });
    
    // Chat input - full modal
    sendMessageButton.addEventListener('click', sendChatMessage);
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendChatMessage();
        }
    });
    
    // Quick question buttons
    document.querySelectorAll('.chat-option-btn').forEach(button => {
        if (button.id !== 'whatsapp-btn') {
            button.addEventListener('click', function() {
                const question = this.getAttribute('data-question');
                quickQuestion(question);
            });
        }
    });
    
    // WhatsApp button
    whatsappBtn.addEventListener('click', openWhatsApp);
    
    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Your message has been sent. We will respond within 1-2 business days.');
            this.reset();
        });
    }
    
    // Subscribe form
    document.getElementById('subscribe-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input').value.trim();
        if (email) {
            showNotification(`Thank you! Email ${email} has subscribed to our newsletter.`);
            this.querySelector('input').value = '';
        }
    });
    
    // FAQ and Return Policy links
    document.getElementById('faq-link').addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('FAQ page will be available soon! For questions, contact Queency via WhatsApp.');
    });
    
    document.getElementById('return-link').addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('Return policy: Products can be returned within 7 days if defective. Contact Queency via WhatsApp for more information.');
    });
    
    // User icon
    document.getElementById('user-icon').addEventListener('click', function() {
        showNotification('User account feature will be available soon! For assistance, contact Queency via WhatsApp.');
    });
    
    // Hamburger menu
    document.getElementById('hamburger').addEventListener('click', function() {
        const navMenu = document.getElementById('nav-menu');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });
    
    // Countdown timer
    const countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call
    
    // Auto-open chat after 10 seconds if user hasn't interacted
    setTimeout(() => {
        if (unreadMessages === 0) {
            addChatMessage('bot', 'Hi! How can we help you today? Feel free to ask about products, prices, shipping, or chat directly with Queency via WhatsApp for personal assistance!');
        }
    }, 10000);
});

// Responsive Menu Toggle
function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('active');
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        const navMenu = document.getElementById('nav-menu');
        if (window.innerWidth <= 767) {
            navMenu.classList.remove('active');
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (window.innerWidth <= 767) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    }
});

// Update cart layout based on screen size
function updateCartLayout() {
    const cartItems = document.querySelectorAll('.cart-item');
    const isMobile = window.innerWidth <= 767;
    
    cartItems.forEach(item => {
        if (isMobile) {
            item.style.flexDirection = 'column';
            item.style.alignItems = 'flex-start';
            item.style.gap = '15px';
            
            const details = item.querySelector('.cart-item-details');
            if (details) details.style.textAlign = 'center';
            
            const quantity = item.querySelector('.cart-item-quantity');
            if (quantity) quantity.style.justifyContent = 'center';
            
            const total = item.querySelector('.cart-item-total');
            if (total) total.style.textAlign = 'center';
        } else {
            item.style.flexDirection = 'row';
            item.style.alignItems = 'center';
            item.style.gap = '20px';
            
            const details = item.querySelector('.cart-item-details');
            if (details) details.style.textAlign = 'left';
            
            const total = item.querySelector('.cart-item-total');
            if (total) total.style.textAlign = 'right';
        }
    });
}

// Listen for window resize
window.addEventListener('resize', function() {
    updateCartLayout();
    
    // Close mobile menu on resize to larger screens
    if (window.innerWidth > 767) {
        const navMenu = document.getElementById('nav-menu');
        navMenu.classList.remove('active');
    }
});

// Mobile Menu Toggle
function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('active');
    
    // Toggle hamburger icon
    const hamburgerIcon = document.querySelector('#hamburger i');
    if (navMenu.classList.contains('active')) {
        hamburgerIcon.classList.remove('fa-bars');
        hamburgerIcon.classList.add('fa-times');
    } else {
        hamburgerIcon.classList.remove('fa-times');
        hamburgerIcon.classList.add('fa-bars');
    }
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        if (window.innerWidth <= 767) {
            const navMenu = document.getElementById('nav-menu');
            navMenu.classList.remove('active');
            
            const hamburgerIcon = document.querySelector('#hamburger i');
            hamburgerIcon.classList.remove('fa-times');
            hamburgerIcon.classList.add('fa-bars');
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (window.innerWidth <= 767) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            
            const hamburgerIcon = document.querySelector('#hamburger i');
            hamburgerIcon.classList.remove('fa-times');
            hamburgerIcon.classList.add('fa-bars');
        }
    }
});

// Update cart layout for mobile
function updateCartLayout() {
    const cartItems = document.querySelectorAll('.cart-item');
    const isMobile = window.innerWidth <= 767;
    
    cartItems.forEach(item => {
        if (isMobile) {
            item.style.flexDirection = 'column';
            item.style.alignItems = 'center';
            item.style.textAlign = 'center';
            
            const details = item.querySelector('.cart-item-details');
            if (details) details.style.textAlign = 'center';
            
            const quantity = item.querySelector('.cart-item-quantity');
            if (quantity) quantity.style.justifyContent = 'center';
        }
    });
}

// Handle window resize
window.addEventListener('resize', function() {
    updateCartLayout();
    
    // Reset mobile menu on larger screens
    if (window.innerWidth > 767) {
        const navMenu = document.getElementById('nav-menu');
        navMenu.classList.remove('active');
        
        const hamburgerIcon = document.querySelector('#hamburger i');
        hamburgerIcon.classList.remove('fa-times');
        hamburgerIcon.classList.add('fa-bars');
    }
});

// Update in DOMContentLoaded event
document.addEventListener('DOMContentLoaded', function() {
    // ... existing code ...
    
    // Add hamburger menu event listener
    document.getElementById('hamburger').addEventListener('click', toggleMobileMenu);
    
    // Initialize cart layout
    updateCartLayout();
    
    // Prevent zoom on double-tap for mobile
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Touch feedback for buttons
    document.querySelectorAll('button, .category-card, .product-card').forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.opacity = '0.8';
        });
        
        element.addEventListener('touchend', function() {
            this.style.opacity = '1';
        });
        
        element.addEventListener('touchcancel', function() {
            this.style.opacity = '1';
        });
    });
});