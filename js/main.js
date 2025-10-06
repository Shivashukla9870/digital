// Theme handling
const themeToggle = document.querySelector('.theme-toggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

function setTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'system';
    if (savedTheme === 'system') {
        setTheme(prefersDark.matches ? 'dark' : 'light');
    } else {
        setTheme(savedTheme);
    }
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
});

// Listen for system theme changes
prefersDark.addListener((e) => {
    if (localStorage.getItem('theme') === 'system') {
        setTheme(e.matches ? 'dark' : 'light');
    }
});

// Initialize theme on load
document.addEventListener('DOMContentLoaded', initializeTheme);

// Mobile Navigation
document.querySelectorAll('.bottom-nav .nav-item').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelectorAll('.bottom-nav .nav-item').forEach(i => {
            i.classList.remove('active');
        });
        item.classList.add('active');
    });
});

// Platform-specific adjustments
if (document.documentElement.getAttribute('data-platform') === 'mobile') {
    document.body.classList.add('mobile-optimized');
}

// Section Navigation
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    
    // Update navigation active states
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
        }
    });
}

// Handle navigation clicks
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = anchor.getAttribute('href').substring(1);
        showSection(sectionId);
    });
});

// Initialize with home section
document.addEventListener('DOMContentLoaded', () => {
    showSection('home');
});

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('user'));
    const loginBtn = document.querySelector('.btn-login');

    if (user && user.isLoggedIn) {
        // Update login button to show user name
        loginBtn.innerHTML = `
            <span class="material-icons">person</span>
            ${user.name}
        `;
        loginBtn.href = '#profile';
    } else {
        loginBtn.href = 'auth.html';
    }
});
