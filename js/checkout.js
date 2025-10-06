class CheckoutHandler {
    constructor() {
        this.initPaymentMethods();
        this.loadOrderDetails();
    }

    initPaymentMethods() {
        document.querySelectorAll('.payment-option').forEach(option => {
            option.addEventListener('click', () => {
                // Remove active class from all options
                document.querySelectorAll('.payment-option').forEach(opt => 
                    opt.classList.remove('active'));
                option.classList.add('active');

                // Hide all payment sections
                document.querySelectorAll('.payment-section').forEach(section => 
                    section.classList.remove('active'));

                // Show selected payment section
                const methodId = option.dataset.method;
                document.getElementById(`${methodId}Section`).classList.add('active');
            });
        });

        // Handle card form submission
        document.getElementById('cardForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.processPayment('card');
        });

        // Handle UPI payment
        const upiButton = document.querySelector('.upi-input-section .btn');
        if (upiButton) {
            upiButton.addEventListener('click', () => {
                const upiId = document.querySelector('.upi-input').value;
                if (upiId) {
                    this.processPayment('upi', upiId);
                } else {
                    alert('Please enter UPI ID');
                }
            });
        }
    }

    loadOrderDetails() {
        // Load cart items from localStorage
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const orderItems = document.getElementById('orderItems');
        const totalAmount = document.getElementById('totalAmount');
        
        let total = 0;
        
        orderItems.innerHTML = cart.map(item => {
            total += item.price;
            return `
                <div class="order-item">
                    <span>${item.name}</span>
                    <span>$${item.price.toFixed(2)}</span>
                </div>
            `;
        }).join('');

        totalAmount.textContent = total.toFixed(2);
    }

    processPayment(method, upiId = '') {
        const button = document.querySelector(`#${method}Section .btn`);
        button.disabled = true;
        button.innerHTML = 'Processing...';

        // Simulate payment processing
        setTimeout(() => {
            alert('Payment successful!');
            localStorage.removeItem('cart');
            window.location.href = '/success.html';
        }, 2000);
    }
}

// Initialize checkout
new CheckoutHandler();
