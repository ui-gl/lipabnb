// Auth.js - Registration and Login functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize form handling
    initializeAuthForms();
    
    // Check for remembered email
    checkRememberedEmail();
});

function initializeAuthForms() {
    // Registration form handling
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegistration);
    }

    // Login form handling
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Google sign-up/sign-in button
    const googleBtn = document.querySelector('.btn-google');
    if (googleBtn) {
        googleBtn.addEventListener('click', handleGoogleAuth);
    }

    // Real-time validation
    setupRealTimeValidation();
}

// Registration form submission
function handleRegistration(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name') || document.getElementById('name').value;
    const email = formData.get('email') || document.getElementById('email').value;
    const password = formData.get('password') || document.getElementById('password').value;

    // Validate form
    if (!validateRegistrationForm(name, email, password)) {
        return;
    }

    // Show loading state
    const submitBtn = e.target.querySelector('.btn-get-started');
    showLoadingState(submitBtn);

    // Simulate API call (replace with actual API call)
    setTimeout(() => {
        hideLoadingState(submitBtn);
        
        // Show success message
        showNotification('Account created successfully! Welcome to lipabnb.', 'success');
        
        // Reset form
        e.target.reset();
        
        // Redirect to dashboard or login page
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        
    }, 2000);
}

// Login form submission
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Validate form
    if (!validateLoginForm(email, password)) {
        return;
    }

    // Show loading state
    const submitBtn = e.target.querySelector('.btn-get-started');
    showLoadingState(submitBtn);

    // Simulate API call (replace with actual API call)
    setTimeout(() => {
        hideLoadingState(submitBtn);
        
        // Show success message
        showNotification('Login successful! Welcome back to lipabnb.', 'success');
        
        // Store remember me preference
        if (rememberMe) {
            localStorage.setItem('rememberMe', 'true');
            localStorage.setItem('userEmail', email);
        }
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 2000);
        
    }, 2000);
}

// Google authentication handler (for both login and register)
function handleGoogleAuth() {
    const googleBtn = document.querySelector('.btn-google');
    showLoadingState(googleBtn);
    
    // Simulate Google OAuth process
    setTimeout(() => {
        hideLoadingState(googleBtn);
        showNotification('Google authentication would be implemented here.', 'info');
    }, 1500);
}

// Form validation
function validateRegistrationForm(name, email, password) {
    let isValid = true;
    const errors = [];

    // Name validation
    if (!name || name.trim().length < 2) {
        errors.push('Name must be at least 2 characters long');
        showFieldError('name', 'Name must be at least 2 characters long');
        isValid = false;
    } else {
        clearFieldError('name');
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        errors.push('Please enter a valid email address');
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    } else {
        clearFieldError('email');
    }

    // Password validation
    if (!password || password.length < 8) {
        errors.push('Password must be at least 8 characters long');
        showFieldError('password', 'Password must be at least 8 characters long');
        isValid = false;
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
        errors.push('Password must contain at least one uppercase letter, one lowercase letter, and one number');
        showFieldError('password', 'Password must contain at least one uppercase letter, one lowercase letter, and one number');
        isValid = false;
    } else {
        clearFieldError('password');
    }

    if (!isValid) {
        showNotification('Please fix the errors below', 'error');
    }

    return isValid;
}

// Login form validation
function validateLoginForm(email, password) {
    let isValid = true;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        showFieldError('loginEmail', 'Please enter a valid email address');
        isValid = false;
    } else {
        clearFieldError('loginEmail');
    }

    // Password validation
    if (!password || password.length < 6) {
        showFieldError('loginPassword', 'Password must be at least 6 characters long');
        isValid = false;
    } else {
        clearFieldError('loginPassword');
    }

    if (!isValid) {
        showNotification('Please fix the errors below', 'error');
    }

    return isValid;
}

// Real-time validation setup
function setupRealTimeValidation() {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const loginEmailInput = document.getElementById('loginEmail');
    const loginPasswordInput = document.getElementById('loginPassword');

    if (nameInput) {
        nameInput.addEventListener('blur', () => validateField('name', nameInput.value));
        nameInput.addEventListener('input', () => clearFieldError('name'));
    }

    if (emailInput) {
        emailInput.addEventListener('blur', () => validateField('email', emailInput.value));
        emailInput.addEventListener('input', () => clearFieldError('email'));
    }

    if (passwordInput) {
        passwordInput.addEventListener('blur', () => validateField('password', passwordInput.value));
        passwordInput.addEventListener('input', () => clearFieldError('password'));
    }

    if (loginEmailInput) {
        loginEmailInput.addEventListener('blur', () => validateField('loginEmail', loginEmailInput.value));
        loginEmailInput.addEventListener('input', () => clearFieldError('loginEmail'));
    }

    if (loginPasswordInput) {
        loginPasswordInput.addEventListener('blur', () => validateField('loginPassword', loginPasswordInput.value));
        loginPasswordInput.addEventListener('input', () => clearFieldError('loginPassword'));
    }
}

// Individual field validation
function validateField(fieldName, value) {
    switch (fieldName) {
        case 'name':
            if (value && value.trim().length < 2) {
                showFieldError('name', 'Name must be at least 2 characters long');
                return false;
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value && !emailRegex.test(value)) {
                showFieldError('email', 'Please enter a valid email address');
                return false;
            }
            break;
        case 'password':
            if (value && value.length < 8) {
                showFieldError('password', 'Password must be at least 8 characters long');
                return false;
            } else if (value && !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
                showFieldError('password', 'Password must contain at least one uppercase letter, one lowercase letter, and one number');
                return false;
            }
            break;
        case 'loginEmail':
            const loginEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value && !loginEmailRegex.test(value)) {
                showFieldError('loginEmail', 'Please enter a valid email address');
                return false;
            }
            break;
        case 'loginPassword':
            if (value && value.length < 6) {
                showFieldError('loginPassword', 'Password must be at least 6 characters long');
                return false;
            }
            break;
    }
    clearFieldError(fieldName);
    return true;
}

// Show field error
function showFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    if (field) {
        field.classList.add('is-invalid');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.invalid-feedback');
        if (existingError) {
            existingError.remove();
        }
        
        // Add new error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'invalid-feedback';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    }
}

// Clear field error
function clearFieldError(fieldName) {
    const field = document.getElementById(fieldName);
    if (field) {
        field.classList.remove('is-invalid');
        const errorDiv = field.parentNode.querySelector('.invalid-feedback');
        if (errorDiv) {
            errorDiv.remove();
        }
    }
}

// Show loading state
function showLoadingState(button) {
    button.classList.add('btn-loading');
    button.disabled = true;
}

// Hide loading state
function hideLoadingState(button) {
    button.classList.remove('btn-loading');
    button.disabled = false;
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : type === 'error' ? '#f5c6cb' : '#bee5eb'};
        border-radius: 8px;
        padding: 1rem;
        max-width: 400px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        animation: slideInRight 0.3s ease-out;
    `;

    // Add to page
    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    
    .notification-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        margin-left: 1rem;
        color: inherit;
        opacity: 0.7;
    }
    
    .notification-close:hover {
        opacity: 1;
    }
    
    .form-control.is-invalid {
        border-color: #dc3545;
    }
    
    .invalid-feedback {
        display: block;
        width: 100%;
        margin-top: 0.25rem;
        font-size: 0.875rem;
        color: #dc3545;
    }
`;
document.head.appendChild(notificationStyles);

// Check for remembered email on page load
function checkRememberedEmail() {
    const rememberMe = localStorage.getItem('rememberMe');
    const userEmail = localStorage.getItem('userEmail');
    const loginEmailInput = document.getElementById('loginEmail');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    
    if (rememberMe === 'true' && userEmail && loginEmailInput) {
        loginEmailInput.value = userEmail;
        if (rememberMeCheckbox) {
            rememberMeCheckbox.checked = true;
        }
    }
}
