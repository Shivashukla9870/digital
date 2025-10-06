class PaymentHandler {
    constructor() {
        this.currentMethod = 'card';
        this.totalAmount = 0;
        this.init();
    }

    init() {
        this.totalAmount = this.getCartTotal();
        this.initPaymentMethods();
        this.initPayPal();
    }

    initPaymentMethods() {
        // Payment method switching
        document.querySelectorAll('.payment-option').forEach(option => {
            option.addEventListener('click', () => this.switchPaymentMethod(option));
        });

        // UPI Input handling
        const upiInput = document.querySelector('.upi-input');
        if (upiInput) {
            upiInput.addEventListener('input', (e) => {
                const verifyBtn = document.querySelector('.upi-verify-btn');
                verifyBtn.disabled = !e.target.value;
            });
        }

        // UPI Verify button
        const verifyBtn = document.querySelector('.upi-verify-btn');
        if (verifyBtn) {
            verifyBtn.addEventListener('click', () => this.verifyUPI());
        }

        // Copy UPI ID button
        const copyBtn = document.querySelector('.copy-upi-btn');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => this.copyUPIId());
        }
    }

    initPayPal() {
        if (window.paypal) {
            paypal.Buttons({
                createOrder: (data, actions) => {
                    return actions.order.create({
                        purchase_units: [{
                            amount: {
                                value: this.totalAmount.toFixed(2)
                            }
                        }]
                    });
                },
                onApprove: (data, actions) => {
                    return actions.order.capture().then(details => {
                        this.processPayment('PayPal');
                    });
                }
            }).render('#paypal-button-container');
        }
    }

    switchPaymentMethod(option) {
        const methodName = option.getAttribute('data-method');
        
        // Update active states
        document.querySelectorAll('.payment-option').forEach(opt => 
            opt.classList.remove('active'));
        option.classList.add('active');

        // Hide all sections
        document.querySelectorAll('.payment-section').forEach(section => {
            section.style.display = 'none';
            section.classList.remove('active');
        });

        // Show selected section
        const selectedSection = document.querySelector(`.${methodName}-section`);
        if (selectedSection) {
            selectedSection.style.display = 'block';
            selectedSection.classList.add('active');
            
            if (methodName === 'upi') {
                this.updateUPIAmount();
            }
        }

        this.currentMethod = methodName;
    }

    verifyUPI() {
        const upiId = document.querySelector('.upi-input').value;
        const verifyBtn = document.querySelector('.upi-verify-btn');
        
        verifyBtn.disabled = true;
        verifyBtn.innerHTML = '<span class="material-icons">sync</span> Verifying...';

        // Simulate UPI verification
        setTimeout(() => {
            if (this.isValidUPI(upiId)) {
                this.showSuccess('UPI ID verified!');
                document.querySelector('.upi-pay-btn').style.display = 'block';
                verifyBtn.style.display = 'none';
            } else {
                this.showError('Invalid UPI ID');
                verifyBtn.disabled = false;
                verifyBtn.innerHTML = 'Verify UPI';
            }
        }, 1500);
    }

    isValidUPI(upiId) {
        // Basic UPI validation
        const upiRegex = /^[\w\.\-]+@[\w\-]+$/;
        return upiRegex.test(upiId);
    }

    copyUPIId() {
        const upiId = document.querySelector('.merchant-upi-id').textContent;
        navigator.clipboard.writeText(upiId).then(() => {
            this.showSuccess('UPI ID copied!');
        });
    }

    updateUPIAmount() {
        const amountElements = document.querySelectorAll('.upi-amount');
        amountElements.forEach(el => {
            el.textContent = `₹${this.totalAmount.toFixed(2)}`;
        });
    }

    handleUPIPayment() {
        const upiId = document.querySelector('.upi-input').value;
        if (!upiId) {
            this.showError('Please enter UPI ID');
            return;
        }

        this.processPayment('UPI');
    }

    handleCardPayment() {
        const cardNumber = document.querySelector('#cardNumber').value;
        const expiry = document.querySelector('#cardExpiry').value;
        const cvv = document.querySelector('#cardCvv').value;

        if (!cardNumber || !expiry || !cvv) {
            this.showError('Please fill all card details');
            return;
        }

        this.processPayment('Card');
    }

    processPayment(method) {
        const btn = document.querySelector(`.${this.currentMethod}-section .btn-primary`);
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<span class="material-icons">sync</span> Processing...';
        }

        // Simulate payment processing
        setTimeout(() => {
            this.showSuccess(`${method} Payment Successful!`);
            localStorage.removeItem('cart');
            
            // Redirect to success page after 2 seconds
            setTimeout(() => {
                window.location.href = '/success.html';
            }, 2000);
        }, 1500);
    }

    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'payment-message error';
        errorDiv.textContent = message;
        this.showMessage(errorDiv);
    }

    showSuccess(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'payment-message success';
        successDiv.textContent = message;
        this.showMessage(successDiv);
    }

    showMessage(messageDiv) {
        const container = document.querySelector('.payment-messages');
        if (container) {
            container.appendChild(messageDiv);
            setTimeout(() => messageDiv.remove(), 3000);
        }
    }

    getCartTotal() {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        return cart.reduce((total, item) => total + item.price, 0);
    }
}

// Initialize payment handler when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PaymentHandler();
});
