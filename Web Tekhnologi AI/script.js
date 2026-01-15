let cartItems = [];

function addToCart(productName) {
    cartItems.push(productName);
    updateCartCount();
    alert(`${productName} berhasil ditambahkan ke keranjang!`);
}

function updateCartCount() {
    document.getElementById('cartCount').textContent = cartItems.length;
}

function showCart() {
    if (cartItems.length === 0) {
        alert('Keranjang belanja Anda kosong!');
    } else {
        alert(`Isi Keranjang (${cartItems.length} item):\n\n${cartItems.join('\n')}`);
    }
}