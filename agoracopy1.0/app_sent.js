function handleReturnHome() {
    // Add your navigation logic here
    console.log('Returning to home page');
    // Example: window.location.href = '/';
    // Or if using a router: router.push('/');
}

// Add some interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Animate the check icon after page load
    setTimeout(() => {
        const checkIcon = document.querySelector('.check-icon');
        checkIcon.style.transform = 'scale(1.05)';
        setTimeout(() => {
            checkIcon.style.transform = 'scale(1)';
        }, 200);
    }, 100);
});