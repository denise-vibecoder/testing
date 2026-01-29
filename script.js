// ============================================
// CHAKRIT'S RESTAURANT - CONTACT FORM SCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const inputs = {
        fullName: document.getElementById('fullName'),
        phoneNumber: document.getElementById('phoneNumber'),
        emailAddress: document.getElementById('emailAddress'),
        message: document.getElementById('message')
    };

    const errors = {
        fullName: document.getElementById('fullNameError'),
        phoneNumber: document.getElementById('phoneNumberError'),
        emailAddress: document.getElementById('emailAddressError'),
        message: document.getElementById('messageError')
    };

    // Validation patterns
    const patterns = {
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^[\d\s\-\+\(\)]+$/
    };

    // Real-time validation
    Object.keys(inputs).forEach(key => {
        inputs[key].addEventListener('blur', function() {
            validateField(key);
        });

        inputs[key].addEventListener('input', function() {
            if (errors[key].textContent) {
                validateField(key);
            }
        });
    });

    // Validate individual field
    function validateField(fieldName) {
        const field = inputs[fieldName];
        const errorElement = errors[fieldName];
        let isValid = true;
        let errorMessage = '';

        // Clear previous error
        errorElement.textContent = '';
        field.style.borderColor = '#a94e21';

        // Check if empty
        if (!field.value.trim()) {
            isValid = false;
            errorMessage = 'This field is required.';
        } else {
            // Specific validation based on field
            switch(fieldName) {
                case 'fullName':
                    if (field.value.trim().length < 2) {
                        isValid = false;
                        errorMessage = 'Please enter your full name.';
                    }
                    break;

                case 'phoneNumber':
                    if (!patterns.phone.test(field.value)) {
                        isValid = false;
                        errorMessage = 'Please enter a valid phone number.';
                    } else if (field.value.replace(/\D/g, '').length < 10) {
                        isValid = false;
                        errorMessage = 'Phone number must be at least 10 digits.';
                    }
                    break;

                case 'emailAddress':
                    if (!patterns.email.test(field.value)) {
                        isValid = false;
                        errorMessage = 'Please enter a valid email address.';
                    }
                    break;

                case 'message':
                    if (field.value.trim().length < 10) {
                        isValid = false;
                        errorMessage = 'Message must be at least 10 characters.';
                    }
                    break;
            }
        }

        // Display error if invalid
        if (!isValid) {
            errorElement.textContent = errorMessage;
            field.style.borderColor = '#c32f1d';
        } else {
            field.style.borderColor = '#e9991c';
        }

        return isValid;
    }

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate all fields
        let isFormValid = true;
        Object.keys(inputs).forEach(key => {
            if (!validateField(key)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Store form data in sessionStorage (for demo purposes)
            const formData = {
                fullName: inputs.fullName.value,
                phoneNumber: inputs.phoneNumber.value,
                emailAddress: inputs.emailAddress.value,
                message: inputs.message.value,
                timestamp: new Date().toISOString()
            };

            sessionStorage.setItem('contactFormData', JSON.stringify(formData));

            // Add submission animation
            const submitButton = form.querySelector('.submit-button');
            submitButton.textContent = 'Sending...';
            submitButton.style.background = 'linear-gradient(135deg, #2f4f4f 0%, #a94e21 100%)';
            submitButton.disabled = true;

            // Simulate form submission delay
            setTimeout(() => {
                // Redirect to confirmation page
                window.location.href = 'confirmation.html';
            }, 800);
        } else {
            // Scroll to first error
            const firstError = form.querySelector('.error-message:not(:empty)');
            if (firstError) {
                firstError.parentElement.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
            }
        }
    });

    // Add visual feedback for form interactions
    Object.values(inputs).forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.01)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });

    // Prevent form submission on Enter key (except in textarea)
    Object.entries(inputs).forEach(([key, input]) => {
        if (key !== 'message') {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    const fields = Object.keys(inputs);
                    const currentIndex = fields.indexOf(key);
                    if (currentIndex < fields.length - 1) {
                        inputs[fields[currentIndex + 1]].focus();
                    }
                }
            });
        }
    });

    // Add entrance animation for form elements
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        setTimeout(() => {
            group.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, 100 * index);
    });
});
