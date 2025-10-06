class Cart {
    constructor() {
        this.items = [];
        this.init();
        this.initCheckout();
    }

    init() {
        // Add to cart buttons
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.dataset.id;
                const productCard = e.target.closest('.product-card');
                const product = {
                    id: productId,
                    name: productCard.querySelector('h3').textContent,
                    price: parseFloat(productCard.querySelector('.product-price').textContent.replace('$', '')),
                    image: productCard.querySelector('img').src
                };
                this.addItem(product);
            });
        });

        // Clear cart button
        document.querySelector('.clear-cart')?.addEventListener('click', () => this.clearCart());

        // Checkout button
        document.querySelector('.checkout')?.addEventListener('click', () => this.checkout());

        // Initialize quantity controls
        document.querySelectorAll('.quantity-controls').forEach(control => {
            const decreaseBtn = control.querySelector('.decrease-qty');
            const increaseBtn = control.querySelector('.increase-qty');
            const quantitySpan = control.querySelector('.quantity');

            decreaseBtn.addEventListener('click', () => {
                let qty = parseInt(quantitySpan.textContent);
                if (qty > 1) {
                    quantitySpan.textContent = qty - 1;
                }
            });

            increaseBtn.addEventListener('click', () => {
                let qty = parseInt(quantitySpan.textContent);
                quantitySpan.textContent = qty + 1;
            });
        });
    }

    addItem(product) {
        this.items.push(product);
        this.updateCart();
        this.showNotification(`${product.name} added to cart`);
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.updateCart();
    }

    clearCart() {
        this.items = [];
        this.updateCart();
    }

    updateCart() {
        const cartItems = document.querySelector('.cart-items');
        const cartTotal = document.querySelector('.cart-total');
        
        if (!cartItems) return;

        cartItems.innerHTML = '';
        this.total = 0;

        this.items.forEach(item => {
            this.total += item.price;
            cartItems.innerHTML += `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-content">
                        <h3>${item.name}</h3>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    </div>
                    <span class="material-icons cart-item-remove" data-id="${item.id}">delete</span>
                </div>
            `;
        });

        if (cartTotal) {
            cartTotal.textContent = `$${this.total.toFixed(2)}`;
        }

        // Add remove item listeners
        document.querySelectorAll('.cart-item-remove').forEach(button => {
            button.addEventListener('click', (e) => {
                this.removeItem(e.target.dataset.id);
            });
        });
    }

    showNotification(message) {
        // Simple notification
        alert(message);
    }

    checkout() {
        if (this.items.length === 0) {
            this.showNotification('Cart is empty!');
            return;
        }
        // Add checkout logic here
        this.showNotification('Proceeding to checkout...');
    }

    initCheckout() {
        const checkoutBtn = document.getElementById('proceedCheckout');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                if (this.items.length > 0) {
                    // Save cart to localStorage
                    localStorage.setItem('cart', JSON.stringify(this.items));
                    // Redirect to checkout page
                    window.location.href = 'checkout.html';
                } else {
                    alert('Your cart is empty!');
                }
            });
        }
    }
}

// Initialize cart
document.addEventListener('DOMContentLoaded', () => {
    const cart = new Cart();
    cart.initCheckout();
});
            });
        });

        // Payment form submission
        document.getElementById('paymentForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.processPayment();
        });
    }

    showCheckoutSection() {
        const checkoutSection = document.getElementById('checkoutSection');
        checkoutSection.classList.add('active');
        
        // Update order summary
        const orderItems = document.getElementById('orderItems');
        orderItems.innerHTML = this.items.map(item => `
            <div class="order-item">
                <span>${item.name}</span>
                <span>$${item.price.toFixed(2)}</span>
            </div>
        `).join('');
        
        document.getElementById('orderTotal').textContent = this.total.toFixed(2);
    }

    processPayment() {
        // Simulating payment processing
        const paymentMethod = document.querySelector('.payment-option.active')
            .dataset.method;
        
        this.showLoadingState();
        
        // Simulate API call
        setTimeout(() => {
            this.showSuccessMessage('Payment successful! Thank you for your purchase.');
            this.clearCart();
            document.getElementById('checkoutSection').classList.remove('active');
        }, 2000);
    }

    showLoadingState() {
        const submitBtn = document.querySelector('.payment-form button');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="material-icons">sync</span> Processing...';
    }

    showSuccessMessage(message) {
        alert(message); // Replace with better UI notification
    }
}

// Initialize cart
document.addEventListener('DOMContentLoaded', () => {
    const cart = new Cart();
    cart.initCheckout();
});
