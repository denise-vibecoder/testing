// ============================================
// CHAKRIT'S RESTAURANT - CONFIRMATION PAGE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Retrieve form data from sessionStorage
    const formData = sessionStorage.getItem('contactFormData');
    
    if (formData) {
        const data = JSON.parse(formData);
        console.log('Form submission data:', data);
        
        // Optional: Display personalized message
        // You can use this to customize the confirmation page
        // based on the submitted data
    }

    // Add staggered animation to detail cards
    const detailCards = document.querySelectorAll('.detail-card');
    detailCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 * index + 400);
    });

    // Add animation to info cards
    const infoCards = document.querySelectorAll('.info-card');
    infoCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        }, 150 * index + 800);
    });

    // Add pulsing animation to success icon
    const successIcon = document.querySelector('.success-icon-container');
    if (successIcon) {
        setInterval(() => {
            successIcon.style.transition = 'transform 0.6s ease';
            successIcon.style.transform = 'scale(1.05)';
            setTimeout(() => {
                successIcon.style.transform = 'scale(1)';
            }, 300);
        }, 3000);
    }

    // Add button hover effects with enhanced interactivity
    const buttons = document.querySelectorAll('.back-button, .home-button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });

        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(-1px) scale(0.98)';
        });

        button.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-3px) scale(1)';
        });
    });

    // Add entrance animation for action buttons
    const actionButtons = document.querySelector('.action-buttons');
    if (actionButtons) {
        actionButtons.style.opacity = '0';
        actionButtons.style.transform = 'translateY(20px)';
        setTimeout(() => {
            actionButtons.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
            actionButtons.style.opacity = '1';
            actionButtons.style.transform = 'translateY(0)';
        }, 1000);
    }

    // Clear session storage after a delay (optional)
    // This prevents showing old data if user navigates back
    setTimeout(() => {
        sessionStorage.removeItem('contactFormData');
    }, 5000);
});
