// Main JavaScript functionality for ContentForge landing page

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Typing animation for hero text
    const typingTexts = [
        "Stop Juggling AI Tools",
        "Start Creating Faster",
        "Work Smarter Not Harder"
    ];
    
    let currentIndex = 0;
    let currentChar = 0;
    let isDeleting = false;
    let typingElement = document.querySelector('.typing-animation');
    
    if (typingElement) {
        function typeText() {
            const currentText = typingTexts[currentIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, currentChar - 1);
                currentChar--;
            } else {
                typingElement.textContent = currentText.substring(0, currentChar + 1);
                currentChar++;
            }
            
            if (!isDeleting && currentChar === currentText.length) {
                isDeleting = true;
                setTimeout(typeText, 2000);
            } else if (isDeleting && currentChar === 0) {
                isDeleting = false;
                currentIndex = (currentIndex + 1) % typingTexts.length;
                setTimeout(typeText, 500);
            } else {
                setTimeout(typeText, isDeleting ? 50 : 100);
            }
        }
        
        // Start typing animation
        setTimeout(typeText, 1000);
    }

    // Counter animation for stats
    const animateCounter = (element, start, end, duration) => {
        const startTime = performance.now();
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(start + (end - start) * progress);
            
            if (element.textContent.includes('+')) {
                element.textContent = current + '+';
            } else {
                element.textContent = current;
            }
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        requestAnimationFrame(animate);
    };

    // Intersection Observer for counter animation
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('[data-counter]');
                counters.forEach(counter => {
                    const end = parseInt(counter.getAttribute('data-counter'));
                    const isPlus = counter.textContent.includes('+');
                    animateCounter(counter, 0, end, 2000);
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.bg-primary-600');
    if (statsSection) {
        observer.observe(statsSection);
    }

    // Button click handlers
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function(e) {
            // Add ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('nav');
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg');
            navbar.classList.remove('shadow-sm');
        } else {
            navbar.classList.add('shadow-sm');
            navbar.classList.remove('shadow-lg');
        }
    });

    // Card hover effects
    document.querySelectorAll('.card-hover').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Mobile menu toggle (if needed)
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Form validation for trial signup
    const trialButtons = document.querySelectorAll('button:contains("Trial")');
    trialButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            // Simulate trial signup
            this.textContent = 'Creating Account...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'Trial Started!';
                this.style.backgroundColor = '#10b981';
                
                setTimeout(() => {
                    this.textContent = 'Start Free Trial';
                    this.disabled = false;
                    this.style.backgroundColor = '';
                }, 2000);
            }, 1500);
        });
    });

    // Demo button functionality
    const demoButtons = document.querySelectorAll('button:contains("Demo")');
    demoButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            // Simulate demo request
            this.textContent = 'Scheduling...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'Demo Scheduled!';
                this.style.backgroundColor = '#10b981';
                
                setTimeout(() => {
                    this.textContent = 'Schedule Demo';
                    this.disabled = false;
                    this.style.backgroundColor = '';
                }, 2000);
            }, 1500);
        });
    });

    // Lazy loading for images (if any are added)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Performance optimization: Debounce scroll events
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

    // Debounced scroll handler
    const debouncedScrollHandler = debounce(function() {
        // Add any scroll-based animations here
        const elements = document.querySelectorAll('.fade-in');
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('visible');
            }
        });
    }, 16); // ~60fps

    window.addEventListener('scroll', debouncedScrollHandler);

    // Initialize AOS (Animate On Scroll) equivalent
    const observerElements = document.querySelectorAll('.observe');
    const elementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1 });

    observerElements.forEach(element => {
        elementObserver.observe(element);
    });

    console.log('ContentForge landing page loaded successfully!');
});

// Utility functions
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg text-white z-50 ${
        type === 'success' ? 'bg-green-500' : 'bg-red-500'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function trackEvent(eventName, properties = {}) {
    // Analytics tracking placeholder
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }
    
    console.log('Event tracked:', eventName, properties);
}

// Export functions for external use
window.ContentForge = {
    showNotification,
    trackEvent,
    animateCounter
};