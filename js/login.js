document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Check if credentials match Avnish's account
    if (email === 'avnish@example.com' && password === 'avnish123') {
        // Store user info
        localStorage.setItem('user', JSON.stringify({
            name: 'Avnish',
            email: email,
            isLoggedIn: true
        }));
        
        // Redirect to home page
        window.location.href = 'index.html';
    } else {
        alert('Invalid credentials!');
    }
});
