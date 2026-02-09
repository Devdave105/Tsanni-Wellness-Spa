// ===== Navigation Functionality =====
const navbar = document.getElementById('navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky navigation on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scroll with active link highlighting
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Update active link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== Gallery Lightbox Functionality =====
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let currentImageIndex = 0;
const galleryImages = Array.from(galleryItems).map(item => item.querySelector('img').src);

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentImageIndex = index;
        openLightbox();
    });
});

function openLightbox() {
    lightbox.classList.add('active');
    lightboxImage.src = galleryImages[currentImageIndex];
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

lightboxPrev.addEventListener('click', () => {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImage.src = galleryImages[currentImageIndex];
});

lightboxNext.addEventListener('click', () => {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    lightboxImage.src = galleryImages[currentImageIndex];
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
        closeLightbox();
    } else if (e.key === 'ArrowLeft') {
        lightboxPrev.click();
    } else if (e.key === 'ArrowRight') {
        lightboxNext.click();
    }
});

// ===== Testimonials Slider =====
const testimonialTrack = document.querySelector('.testimonial-track');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialPrev = document.querySelector('.testimonial-prev');
const testimonialNext = document.querySelector('.testimonial-next');
const testimonialDotsContainer = document.querySelector('.testimonial-dots');

let currentTestimonial = 0;
const totalTestimonials = testimonialCards.length;

// Create dots
for (let i = 0; i < totalTestimonials; i++) {
    const dot = document.createElement('div');
    dot.classList.add('testimonial-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToTestimonial(i));
    testimonialDotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll('.testimonial-dot');

function updateTestimonials() {
    testimonialTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;
    
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentTestimonial);
    });
}

function goToTestimonial(index) {
    currentTestimonial = index;
    updateTestimonials();
}

testimonialNext.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    updateTestimonials();
});

testimonialPrev.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    updateTestimonials();
});

// Auto-play testimonials
let testimonialInterval = setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    updateTestimonials();
}, 5000);

// Pause auto-play on hover
const testimonialSlider = document.querySelector('.testimonials-slider');
testimonialSlider.addEventListener('mouseenter', () => {
    clearInterval(testimonialInterval);
});

testimonialSlider.addEventListener('mouseleave', () => {
    testimonialInterval = setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
        updateTestimonials();
    }, 5000);
});

// ===== Form Validation =====
const bookingForm = document.getElementById('bookingForm');
const formSuccess = document.getElementById('formSuccess');

// Phone number validation
function validatePhone(phone) {
    const phoneRegex = /^[0-9]{11}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Name validation
function validateName(name) {
    return name.trim().length >= 2;
}

// Date validation (must be in the future)
function validateDate(date) {
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
}

// Show error
function showError(input, message) {
    const formGroup = input.parentElement;
    const errorMessage = formGroup.querySelector('.error-message');
    
    formGroup.classList.add('error');
    errorMessage.textContent = message;
}

// Clear error
function clearError(input) {
    const formGroup = input.parentElement;
    formGroup.classList.remove('error');
}

// Validate individual field
function validateField(field) {
    const value = field.value.trim();
    
    switch(field.name) {
        case 'name':
            if (!validateName(value)) {
                showError(field, 'Please enter a valid name (at least 2 characters)');
                return false;
            }
            break;
        
        case 'phone':
            if (!validatePhone(value)) {
                showError(field, 'Please enter a valid 11-digit phone number');
                return false;
            }
            break;
        
        case 'service':
            if (value === '') {
                showError(field, 'Please select a service');
                return false;
            }
            break;
        
        case 'date':
            if (!value) {
                showError(field, 'Please select a date');
                return false;
            }
            if (!validateDate(value)) {
                showError(field, 'Please select a future date');
                return false;
            }
            break;
    }
    
    clearError(field);
    return true;
}

// Real-time validation
const formInputs = bookingForm.querySelectorAll('input, select');
formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        validateField(input);
    });
    
    input.addEventListener('input', () => {
        if (input.parentElement.classList.contains('error')) {
            validateField(input);
        }
    });
});

// Form submission
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const serviceInput = document.getElementById('service');
    const dateInput = document.getElementById('date');
    
    let isValid = true;
    
    if (!validateField(nameInput)) isValid = false;
    if (!validateField(phoneInput)) isValid = false;
    if (!validateField(serviceInput)) isValid = false;
    if (!validateField(dateInput)) isValid = false;
    
    if (isValid) {
        // Hide form and show success message
        bookingForm.style.display = 'none';
        formSuccess.classList.add('active');
        
        // Get form data
        const formData = {
            name: nameInput.value,
            phone: phoneInput.value,
            service: serviceInput.value,
            date: dateInput.value,
            message: document.getElementById('message').value
        };
        
        // In a real application, this would send data to a server
        console.log('Booking submitted:', formData);
        
        // Optional: Send to WhatsApp
        setTimeout(() => {
            const serviceName = serviceInput.options[serviceInput.selectedIndex].text;
            const whatsappMessage = `Hello Tsanni Wellness Spa, I want to book a service.%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0AService: ${serviceName}%0APreferred Date: ${formData.date}%0AMessage: ${formData.message}`;
            window.open(`https://wa.me/2348069938446?text=${whatsappMessage}`, '_blank');
        }, 2000);
        
        // Reset form after 5 seconds
        setTimeout(() => {
            bookingForm.reset();
            bookingForm.style.display = 'flex';
            formSuccess.classList.remove('active');
        }, 5000);
    }
});

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Elements to animate
const animatedElements = document.querySelectorAll('.service-card, .package-card, .gallery-item, .testimonial-card, .contact-item, .feature-item, .about-content, .about-image');

animatedElements.forEach(element => {
    element.classList.add('fade-in');
    observer.observe(element);
});

// ===== Minimum Date for Booking =====
const dateInput = document.getElementById('date');
const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);

const minDate = tomorrow.toISOString().split('T')[0];
dateInput.setAttribute('min', minDate);

// ===== Service Card Hover Effect Enhancement =====
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ===== Package Card Selection Effect =====
const packageCards = document.querySelectorAll('.package-card');

packageCards.forEach(card => {
    card.addEventListener('click', function() {
        packageCards.forEach(c => c.style.borderColor = 'transparent');
        if (!this.classList.contains('featured')) {
            this.style.borderColor = 'var(--accent-color)';
        }
    });
});

// ===== Smooth Scroll for All Internal Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===== Loading Animation =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== Prevent Form Resubmission =====
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ===== Service Selection from Service Cards =====
const serviceButtons = document.querySelectorAll('.btn-service');

serviceButtons.forEach((button, index) => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Map button index to service value
        const services = [
            'classic-facial',
            'swedish-massage',
            'deep-tissue',
            'body-polishing',
            'microneedling',
            'skin-tag',
            'stretch-mark',
            'pedicure',
            'general-spa'
        ];
        
        const serviceSelect = document.getElementById('service');
        if (services[index]) {
            serviceSelect.value = services[index];
        }
        
        // Scroll to booking section
        const bookingSection = document.getElementById('booking');
        const offsetTop = bookingSection.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        // Focus on name input after scroll
        setTimeout(() => {
            document.getElementById('name').focus();
        }, 800);
    });
});

// ===== Package Selection from Package Cards =====
const packageButtons = document.querySelectorAll('.btn-package');

packageButtons.forEach((button, index) => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        const packages = ['self-care-pkg', 'besties-pkg', 'lovebirds-pkg'];
        const serviceSelect = document.getElementById('service');
        
        if (packages[index]) {
            serviceSelect.value = packages[index];
        }
        
        // Scroll to booking section
        const bookingSection = document.getElementById('booking');
        const offsetTop = bookingSection.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        // Focus on name input after scroll
        setTimeout(() => {
            document.getElementById('name').focus();
        }, 800);
    });
});

// ===== Hero Button Smooth Scroll =====
const heroButtons = document.querySelectorAll('.hero-buttons .btn');

heroButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const href = button.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===== Performance Optimization: Lazy Load Images =====
const images = document.querySelectorAll('img[src]');

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.src; // Trigger load
            imageObserver.unobserve(img);
        }
    });
});

images.forEach(img => {
    imageObserver.observe(img);
});

// ===== Accessibility: Focus Management =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// ===== Mobile Touch Optimization =====
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// ===== Console Message =====
console.log('%cTsanni Wellness Spa', 'color: #6b1e3a; font-size: 24px; font-weight: bold;');
console.log('%cWebsite by Professional Web Design', 'color: #d4af37; font-size: 14px;');