// Admin credentials (in real app, these would be in a secure database)
const ADMIN_EMAIL = 'admin@digitalstore.com';
const ADMIN_PASSWORD = 'admin123';

// Handle admin login
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('adminLoginForm');
    const logoutBtn = document.getElementById('logoutBtn');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('adminEmail').value;
            const password = document.getElementById('adminPassword').value;

            if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
                // Set admin session
                localStorage.setItem('adminLoggedIn', 'true');
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid credentials!');
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('adminLoggedIn');
            window.location.href = 'login.html';
        });
    }

    // Check admin authentication
    const isAdminPage = window.location.pathname.includes('/admin/');
    const isLoginPage = window.location.pathname.includes('login.html');
    const isAdminLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';

    if (isAdminPage && !isLoginPage && !isAdminLoggedIn) {
        window.location.href = 'login.html';
    }
});
