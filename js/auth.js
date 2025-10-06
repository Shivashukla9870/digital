document.addEventListener('DOMContentLoaded', () => {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const authForms = document.querySelectorAll('.auth-form');

    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;
            
            // Update active tab button
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Show corresponding form
            authForms.forEach(form => {
                form.classList.remove('active');
                if (form.id === `${targetTab}Form`) {
                    form.classList.add('active');
                }
            });
        });
    });

    // Form submissions
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // Add your login logic here
        console.log('Login:', { email, password });
        // On success, redirect to home
        // window.location.href = 'index.html';
    });

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;

        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        // Add your signup logic here
        console.log('Signup:', { name, email, password });
        // On success, redirect to home
        // window.location.href = 'index.html';
    });
});

const USERS = [
    { id: 1, email: 'avnish@example.com', password: 'avnish123', name: 'Avnish' }
];

class Auth {
    constructor() {
        this.loginForm = document.querySelector('#loginForm');
        this.init();
    }

    init() {
        if (this.loginForm) {
            this.loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('loginEmail').value;
                const password = document.getElementById('loginPassword').value;
                this.login(email, password);
            });
        }
    }

    login(email, password) {
        const user = USERS.find(u => u.email === email && u.password === password);
        
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.updateUI(user);
            this.showMessage('Welcome back, ' + user.name + '!', 'success');
            window.location.href = 'index.html';
        } else {
            this.showMessage('Invalid email or password!', 'error');
        }
    }

    updateUI(user) {
        const loginBtn = document.querySelector('.btn-login');
        if (loginBtn && user) {
            loginBtn.innerHTML = `
                <span class="material-icons">person</span>
                ${user.name}
            `;
        }
    }

    showMessage(message, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `auth-message ${type}`;
        messageDiv.textContent = message;
        
        const form = document.querySelector('.auth-form.active');
        form.insertBefore(messageDiv, form.firstChild);
        
        setTimeout(() => messageDiv.remove(), 3000);
    }
}

// Initialize authentication
document.addEventListener('DOMContentLoaded', () => {
    const auth = new Auth();
});
