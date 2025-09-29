document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    const registrationForm = document.getElementById('registrationForm');
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            let isValid = true;
            
            const firstName = document.getElementById('firstName');
            const firstNameError = document.getElementById('firstNameError');
            
            if (!firstName.value.trim()) {
                showError(firstName, firstNameError, 'First name is required');
                isValid = false;
            } else {
                hideError(firstName, firstNameError);
            }
            
            const email = document.getElementById('email');
            const emailError = document.getElementById('emailError');
            
            if (!email.value.trim()) {
                showError(email, emailError, 'Email is required');
                isValid = false;
            } else if (!email.value.includes('@')) {
                showError(email, emailError, 'Email must contain @');
                isValid = false;
            } else {
                hideError(email, emailError);
            }
            
            const phone = document.getElementById('phone');
            const phoneError = document.getElementById('phoneError');
            
            if (!phone.value.trim()) {
                showError(phone, phoneError, 'Phone number is required');
                isValid = false;
            } else {
                let isNumber = true;
                for (let i = 0; i < phone.value.length; i++) {
                    const char = phone.value.charAt(i);
                    if (char < '0' || char > '9') {
                        isNumber = false;
                        break;
                    }
                }
                
                if (!isNumber) {
                    showError(phone, phoneError, 'Phone number must contain only digits');
                    isValid = false;
                } else {
                    hideError(phone, phoneError);
                }
            }
            
            const dob = document.getElementById('dob');
            const dobError = document.getElementById('dobError');
            
            if (!dob.value) {
                showError(dob, dobError, 'Date of birth is required');
                isValid = false;
            } else {
                const birthDate = new Date(dob.value);
                const today = new Date();
                
                let age = today.getFullYear() - birthDate.getFullYear();
                const monthDiff = today.getMonth() - birthDate.getMonth();
                
                if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                    age--;
                }
                
                if (age < 18) {
                    showError(dob, dobError, 'You must be at least 18 years old');
                    isValid = false;
                } else {
                    hideError(dob, dobError);
                }
            }
            
            const experience = document.getElementById('experience');
            const experienceError = document.getElementById('experienceError');
            
            if (!experience.value.trim()) {
                showError(experience, experienceError, 'Experience is required');
                isValid = false;
            } else if (experience.value.trim().length < 10) {
                showError(experience, experienceError, 'Experience must be at least 10 characters');
                isValid = false;
            } else {
                hideError(experience, experienceError);
            }
            
            if (isValid) {
                alert('Form submitted successfully!');
                registrationForm.reset();
            }
        });
    }
});

function showError(input, errorElement, message) {
    input.style.borderColor = '#e74c3c';
    errorElement.textContent = message;
    errorElement.classList.add('active');
}

function hideError(input, errorElement) {
    input.style.borderColor = '';
    errorElement.textContent = '';
    errorElement.classList.remove('active');
}
