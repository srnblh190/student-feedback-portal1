// ============================================
// STUDENT FEEDBACK PORTAL - JAVASCRIPT
// ============================================

// ===== MOBILE MENU TOGGLE =====
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = menuToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!menuToggle.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
});

// ===== IMAGE CAROUSEL =====
class ImageCarousel {
    constructor(carouselId) {
        this.carousel = document.getElementById(carouselId);
        if (!this.carousel) return;
        
        this.slides = this.carousel.querySelectorAll('.carousel-slide');
        this.indicators = document.querySelectorAll('.indicator');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentSlide = 0;
        this.autoPlayInterval = null;
        
        this.init();
    }
    
    init() {
        // Button event listeners
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.previousSlide());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }
        
        // Indicator event listeners
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.previousSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });
        
        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;
        
        this.carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        this.carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });
        
        // Start autoplay
        this.startAutoPlay();
        
        // Pause autoplay on hover
        this.carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.carousel.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    showSlide(index) {
        // Remove active class from all slides and indicators
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Add active class to current slide and indicator
        this.slides[index].classList.add('active');
        this.indicators[index].classList.add('active');
    }
    
    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
        this.showSlide(this.currentSlide);
    }
    
    previousSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.showSlide(this.currentSlide);
    }
    
    goToSlide(index) {
        this.currentSlide = index;
        this.showSlide(this.currentSlide);
    }
    
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.previousSlide();
            }
        }
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 5000); // Change slide every 5 seconds
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new ImageCarousel('imageCarousel');
});

// ===== FORM VALIDATION =====
document.addEventListener('DOMContentLoaded', function() {
    const feedbackForm = document.getElementById('feedbackForm');
    const contactForm = document.getElementById('contactForm');
    
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (validateFeedbackForm()) {
                // Show success message
                showSuccessMessage();
                
                // Optionally, you can collect form data here
                const formData = collectFormData(feedbackForm);
                console.log('Feedback submitted:', formData);
                
                // Reset form after delay
                setTimeout(() => {
                    feedbackForm.reset();
                    hideSuccessMessage();
                }, 3000);
            }
        });
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm()) {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
            }
        });
    }
});

function validateFeedbackForm() {
    const form = document.getElementById('feedbackForm');
    
    // Check required fields
    const program = form.querySelector('#program').value;
    const yearOfStudy = form.querySelector('#yearOfStudy').value;
    const courseName = form.querySelector('#courseName').value;
    const improvements = form.querySelector('#improvements').value;
    
    // Check if radio buttons are selected
    const courseRating = form.querySelector('input[name="courseRating"]:checked');
    const teachingQuality = form.querySelector('input[name="teachingQuality"]:checked');
    const materialsQuality = form.querySelector('input[name="materialsQuality"]:checked');
    const recommend = form.querySelector('input[name="recommend"]:checked');
    
    if (!program) {
        alert('Please select your program of study.');
        return false;
    }
    
    if (!yearOfStudy) {
        alert('Please select your year of study.');
        return false;
    }
    
    if (!courseName.trim()) {
        alert('Please enter the course name.');
        return false;
    }
    
    if (!courseRating) {
        alert('Please rate the overall course.');
        return false;
    }
    
    if (!teachingQuality) {
        alert('Please rate the teaching quality.');
        return false;
    }
    
    if (!materialsQuality) {
        alert('Please rate the course materials quality.');
        return false;
    }
    
    if (!improvements.trim()) {
        alert('Please provide suggestions for improvement.');
        return false;
    }
    
    if (!recommend) {
        alert('Please indicate if you would recommend this course.');
        return false;
    }
    
    return true;
}

function validateContactForm() {
    const form = document.getElementById('contactForm');
    
    const name = form.querySelector('#contactName').value;
    const email = form.querySelector('#contactEmail').value;
    const subject = form.querySelector('#subject').value;
    const message = form.querySelector('#message').value;
    
    if (!name.trim()) {
        alert('Please enter your name.');
        return false;
    }
    
    if (!email.trim() || !isValidEmail(email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    if (!subject.trim()) {
        alert('Please enter a subject.');
        return false;
    }
    
    if (!message.trim()) {
        alert('Please enter your message.');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    const form = document.getElementById('feedbackForm');
    
    if (successMessage && form) {
        successMessage.style.display = 'block';
        form.style.display = 'none';
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function hideSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    const form = document.getElementById('feedbackForm');
    
    if (successMessage && form) {
        successMessage.style.display = 'none';
        form.style.display = 'block';
    }
}

function collectFormData(form) {
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        if (data[key]) {
            // Handle multiple values (like checkboxes)
            if (Array.isArray(data[key])) {
                data[key].push(value);
            } else {
                data[key] = [data[key], value];
            }
        } else {
            data[key] = value;
        }
    }
    
    return data;
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only prevent default for hash links on the same page
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// ===== NAVBAR SCROLL EFFECT =====
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add shadow on scroll
    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(44, 95, 124, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(44, 95, 124, 0.08)';
    }
    
    lastScrollTop = scrollTop;
});

// ===== ANIMATE ON SCROLL =====
function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-card, .service-card, .stat-card, .insight-card, .story-card, .infographic-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    animateOnScroll();
});

// ===== FORM INPUT ENHANCEMENTS =====
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[type="text"], input[type="email"], textarea, select');
    
    inputs.forEach(input => {
        // Add focus effects
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.01)';
            this.parentElement.style.transition = 'transform 0.2s ease';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
        
        // Character counter for textareas
        if (input.tagName === 'TEXTAREA') {
            const maxLength = input.getAttribute('maxlength');
            if (maxLength) {
                const counter = document.createElement('div');
                counter.className = 'char-counter';
                counter.style.fontSize = '0.85rem';
                counter.style.color = 'var(--text-light)';
                counter.style.marginTop = '0.25rem';
                counter.textContent = `0 / ${maxLength} characters`;
                
                input.parentElement.appendChild(counter);
                
                input.addEventListener('input', function() {
                    const length = this.value.length;
                    counter.textContent = `${length} / ${maxLength} characters`;
                    
                    if (length > maxLength * 0.9) {
                        counter.style.color = 'var(--accent-color)';
                    } else {
                        counter.style.color = 'var(--text-light)';
                    }
                });
            }
        }
    });
});

// ===== PRINT FUNCTIONALITY =====
function printPage() {
    window.print();
}

// ===== DATA TABLE ENHANCEMENTS =====
document.addEventListener('DOMContentLoaded', function() {
    const tables = document.querySelectorAll('.data-table');
    
    tables.forEach(table => {
        // Add row hover effects
        const rows = table.querySelectorAll('tbody tr');
        rows.forEach(row => {
            row.addEventListener('mouseenter', function() {
                this.style.cursor = 'pointer';
            });
        });
        
        // Make table rows expandable (optional feature)
        rows.forEach((row, index) => {
            row.addEventListener('click', function() {
                // You can add expand/collapse functionality here
                console.log('Row clicked:', index);
            });
        });
    });
});

// ===== UTILITY FUNCTIONS =====

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Format number with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Get current date formatted
function getCurrentDate() {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
}

// ===== CONSOLE WELCOME MESSAGE =====
console.log('%c Student Feedback Portal ', 'background: #2c5f7c; color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Developed for Business Analytics Students ', 'background: #d4a574; color: white; font-size: 14px; padding: 5px; border-radius: 3px;');
console.log('Version 1.0.0 | © 2025');