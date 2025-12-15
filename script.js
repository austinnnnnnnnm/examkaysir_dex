const products = [
    { id: 1, name: 'Running Shoes', price: 1200.00, image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Lightweight and comfortable running shoes, perfect for your daily jog.', brand: 'Nike', material: 'Mesh', stock: 15 },
    { id: 2, name: 'Basketball Shoes', price: 3500.00, image: 'https://images.pexels.com/photos/2385477/pexels-photo-2385477.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'High-top basketball shoes with excellent ankle support and grip.', brand: 'Adidas', material: 'Synthetic Leather', stock: 8 },
    { id: 3, name: 'Casual Sneakers', price: 850.00, image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Stylish and versatile sneakers for everyday wear.', brand: 'Vans', material: 'Canvas', stock: 25 },
    { id: 4, name: 'Leather Boots', price: 2500.00, image: 'https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Durable and fashionable leather boots for a rugged look.', brand: 'Dr. Martens', material: 'Genuine Leather', stock: 12 },
    { id: 5, name: 'Flip Flops', price: 300.00, image: 'https://images.pexels.com/photos/267202/pexels-photo-267202.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Comfortable flip flops for the beach or just lounging around.', brand: 'Havaianas', material: 'Rubber', stock: 50 },
    { id: 6, name: 'High Heels', price: 1800.00, image: 'https://images.pexels.com/photos/336372/pexels-photo-336372.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Elegant high heels for special occasions, adding a touch of class to your outfit.', brand: 'Charles & Keith', material: 'Faux Leather', stock: 10 },
    { id: 7, name: 'Sandals', price: 550.00, image: 'https://images.pexels.com/photos/267294/pexels-photo-267294.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Open-toed sandals, perfect for a sunny day out or a walk on the beach.', brand: 'Birkenstock', material: 'Cork, Leather', stock: 18 },
    { id: 8, name: 'Loafers', price: 2200.00, image: 'https://images.pexels.com/photos/2529157/pexels-photo-2529157.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Classic loafers made from genuine leather, combining comfort and style.', brand: 'Sperry', material: 'Leather', stock: 20 },
];

// Load cart from localStorage or initialize as an empty array
let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

function displayProducts(items) {
    const productsDiv = document.getElementById('products');
    productsDiv.innerHTML = '';
    items.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        // The product data is now also used by details.js, so we keep it here.
        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3>${product.name}</h3>
            <p>Price: ₱${product.price.toFixed(2)}</p>
            <div class="product-buttons">
                <a href="details.html?id=${product.id}" class="details-btn">Details</a>
                <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        productsDiv.appendChild(productDiv);
    });
}

function addToCart(id) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        const product = products.find(p => p.id === id);
        if (product) {
            cart.push({ ...product, quantity: 1 });
        }
    }
    saveCart();
    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name} (x${item.quantity}) - ₱${(item.price * item.quantity).toFixed(2)}</span>
            <button class="remove-from-cart-btn" data-id="${item.id}">Remove</button>
        `;
        cartItems.appendChild(li);
        total += item.price * item.quantity;
    });

    cartTotal.textContent = `Total: ₱${total.toFixed(2)}`;
}

// --- This block should only run on the main page (index.html) ---
if (document.getElementById('products')) {
    // Event Delegation for dynamically created buttons
    document.body.addEventListener('click', function(event) {
        // Add to Cart button
        if (event.target.classList.contains('add-to-cart-btn')) {
            const productId = parseInt(event.target.getAttribute('data-id'));
            if (productId) { // Ensure it's a valid number
                addToCart(productId);
            }
        }

        // Remove from Cart button
        if (event.target.classList.contains('remove-from-cart-btn')) {
            const productId = parseInt(event.target.getAttribute('data-id'));
            removeFromCart(productId);
        }
    });

    document.getElementById('searchBar').addEventListener('input', function() {
        const query = this.value.toLowerCase();
        const filtered = products.filter(p => p.name.toLowerCase().includes(query));
        displayProducts(filtered);
    });

    document.getElementById('purchaseBtn').addEventListener('click', function() {
        if (cart.length > 0) {
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            alert(`Purchase successful! Total: ₱${total.toFixed(2)}`);
            cart = [];
            saveCart(); // Clear the cart in localStorage
            updateCart();
        } else {
            alert('Cart is empty!');
        }
    });

    displayProducts(products);
    updateCart(); // Initial cart display on page load
}
