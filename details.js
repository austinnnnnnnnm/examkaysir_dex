// This function is a simplified version of the one in script.js
// It only handles the logic, not the UI update for the main page cart.
function addToCartFromDetails(id) {
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        const product = products.find(p => p.id === id);
        if (product) {
            cart.push({ ...product, quantity: 1 });
        }
    }
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    alert('Item added to cart!');
}

document.addEventListener('DOMContentLoaded', () => {
    // Get the product ID from the URL query parameter
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id'));

    const detailsContainer = document.getElementById('product-details-content');

    // Find the product from the 'products' array (which is in script.js)
    const product = products.find(p => p.id === productId);

    if (product) {
        // If product is found, display its details
        detailsContainer.innerHTML = `
            <div class="details-card">
                <img src="${product.image}" alt="${product.name}" class="details-image">
                <div class="details-info">
                    <h2>${product.name}</h2>
                    <p class="details-price">₱${product.price.toFixed(2)}</p>
                    <ul class="details-list">
                        <li><strong>Brand:</strong> ${product.brand}</li>
                        <li><strong>Material:</strong> ${product.material}</li>
                        <li><strong>Stock:</strong> ${product.stock > 0 ? `${product.stock} left` : 'Out of Stock'}</li>
                    </ul>
                    <p class="details-description">${product.description}</p>
                    <button class="add-to-cart-btn" onclick="addToCartFromDetails(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
    } else {
        // If product is not found, show an error message
        detailsContainer.innerHTML = `
            <p class="error-text">Product not found. Please <a href="index.html">go back to the store</a>.</p>
        `;
    }
});