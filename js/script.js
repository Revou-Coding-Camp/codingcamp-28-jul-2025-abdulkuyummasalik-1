class WebsiteManager {
    constructor() {
        this.currentPage = 'home';
        this.initializeEventListeners();
        this.updateDateTime();
        this.setupNavigation();
        this.setupFormValidation();
    }

    initializeEventListeners() {
        const form = document.getElementById('messageForm');
        const nameInput = document.getElementById('name');
        
        // Form submission
        form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        
        // Real-time name validation for welcome message
        nameInput.addEventListener('input', (e) => this.updateWelcomeMessage(e.target.value));
        
        // Real-time form output updates
        this.setupRealTimeOutput();
    }

    setupRealTimeOutput() {
        const formFields = [
            { input: 'name', output: 'outputName' },
            { input: 'targetLang', output: 'outputTargetLang' },
            { input: 'subject', output: 'outputSubject' },
            { input: 'messageText', output: 'outputMessage' }
        ];

        formFields.forEach(field => {
            const inputElement = document.getElementById(field.input);
            const outputElement = document.getElementById(field.output);
            
            inputElement.addEventListener('input', (e) => {
                const value = e.target.value.trim();
                outputElement.textContent = value || 'Not filled yet';
            });
        });
    }

    setupFormValidation() {
        const inputs = ['name', 'targetLang', 'subject', 'messageText'];
        
        inputs.forEach(inputId => {
            const element = document.getElementById(inputId);
            element.addEventListener('blur', () => this.validateField(inputId));
            element.addEventListener('input', () => this.clearError(inputId));
        });
    }

    validateField(fieldId) {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(fieldId + 'Error');
        let isValid = true;

        // Remove previous error styling
        field.classList.remove('error');
        errorElement.style.display = 'none';

        // Validation logic
        if (!field.value.trim()) {
            this.showError(field, errorElement, this.getErrorMessage(fieldId, 'empty'));
            isValid = false;
        } else if (fieldId === 'name' && field.value.trim().length < 2) {
            this.showError(field, errorElement, 'Name must be at least 2 characters long');
            isValid = false;
        } else if (fieldId === 'messageText' && field.value.trim().length < 10) {
            this.showError(field, errorElement, 'Message must be at least 10 characters long');
            isValid = false;
        }

        return isValid;
    }

    getErrorMessage(fieldId, type) {
        const messages = {
            name: 'Please enter your name',
            targetLang: 'Please select a target language',
            subject: 'Please enter a subject',
            messageText: 'Please enter your message'
        };
        return messages[fieldId] || 'This field is required';
    }

    showError(field, errorElement, message) {
        field.classList.add('error');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    clearError(fieldId) {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(fieldId + 'Error');
        
        field.classList.remove('error');
        errorElement.style.display = 'none';
    }

    updateWelcomeMessage(name) {
        const welcomeTitle = document.getElementById('welcomeTitle');
        if (name.trim()) {
            welcomeTitle.textContent = `Hi ${name}, Welcome To Website`;
        } else {
            welcomeTitle.textContent = 'Hi Hart, Welcome To Website';
        }
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        // Validate all fields
        const fields = ['name', 'targetLang', 'subject', 'messageText'];
        let allValid = true;
        
        fields.forEach(fieldId => {
            if (!this.validateField(fieldId)) {
                allValid = false;
            }
        });

        if (allValid) {
            this.submitForm();
        } else {
            // Focus on first error field
            const firstError = document.querySelector('.error');
            if (firstError) {
                firstError.focus();
            }
        }
    }

    submitForm() {
        const form = document.getElementById('messageForm');
        const successMessage = document.getElementById('successMessage');
        
        // Show success message
        successMessage.style.display = 'block';
        
        // Keep the output values (don't reset them)
        // Only reset the form inputs
        form.reset();
        
        // Update welcome message back to default
        this.updateWelcomeMessage('');
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);

        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth' });
    }

    updateDateTime() {
        const dateElement = document.getElementById('currentDate');
        const updateTime = () => {
            const now = new Date();
            const options = {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                timeZoneName: 'short'
            };
            dateElement.textContent = now.toLocaleDateString('en-GB', options);
        };
        
        updateTime();
        // Update every minute
        setInterval(updateTime, 60000);
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-links a[data-page]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPage = link.getAttribute('data-page');
                this.showPage(targetPage);
                
                // Update active nav link
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

    showPage(pageId) {
        // Hide all pages
        const pages = document.querySelectorAll('.page-section');
        pages.forEach(page => {
            page.classList.remove('active');
        });
        
        // Show target page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = pageId;
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
}

// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WebsiteManager();
    
    // Add interactive effects
    addInteractiveEffects();
});

function addInteractiveEffects() {
    // Headquarters hover effects
    const hqItems = document.querySelectorAll('.hq-item');
    hqItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Stats hover effects
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Vision & Mission hover effects
    const vmItems = document.querySelectorAll('.vm-item');
    vmItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Submit button loading effect
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.addEventListener('click', function(e) {
        if (this.closest('form').checkValidity()) {
            this.textContent = 'Sending...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
            }, 2000);
        }
    });

    // Smooth animations for page sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all major sections
    const sections = document.querySelectorAll('.welcome-section, .about-section, .vision-mission, .headquarters, .message-section, .profile-page');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Additional utility functions
function formatDate(date) {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals or reset form
        const successMessage = document.getElementById('successMessage');
        if (successMessage.style.display === 'block') {
            successMessage.style.display = 'none';
        }
    }
});

// Console log for debugging
console.log('Portfolio Website Initialized Successfully!');
console.log('Features: Multi-page Navigation, Form Validation, Real-time Output, Responsive Design');