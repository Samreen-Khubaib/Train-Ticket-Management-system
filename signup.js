document.getElementById('signupForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (!email || !password || !confirmPassword) {
        alert('Please fill in all required fields.');
    } else if (password !== confirmPassword) {
        alert('Passwords do not match. Please try again.');
    } else {
        try {
            const response = await fetch('http://localhost:5500/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                alert('Sign Up successful! Redirecting to Login...');
                window.location.href = `login.html?email=${encodeURIComponent(email)}`;
            } else {
                alert(data.message || 'Sign Up failed. Please try again.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred. Please try again later.');
        }
    }
});