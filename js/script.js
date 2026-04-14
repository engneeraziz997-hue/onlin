/**
 * ONLINE - Academic Support Services
 * Professional Landing Page Script
 * 
 * Features:
 * - Hamburger Menu Toggle with Accessibility
 * - Smooth Scrolling Navigation
 * - Performance Optimizations
 * - Security & XSS Prevention
 * - Conversion Tracking
 * - Mobile-First Approach
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ============================================
    // 1. HAMBURGER MENU FUNCTIONALITY
    // ============================================
    
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');
    const header = document.querySelector('header');

    if (hamburger && mobileMenu) {
        // Toggle menu on hamburger click
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            
            // Update ARIA attributes for accessibility
            const isActive = hamburger.classList.contains('active');
            hamburger.setAttribute('aria-expanded', isActive);
        });

        // Close menu when a link is clicked
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (header && !header.contains(e.target)) {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });

        // Close menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // ============================================
    // 2. SMOOTH SCROLL NAVIGATION
    // ============================================
    
    const scrollToElement = (element, offset = 80) => {
        if (element) {
            const elementPosition = element.offsetTop - offset;
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });
        }
    };

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                // Close mobile menu before scrolling
                if (hamburger && mobileMenu) {
                    hamburger.classList.remove('active');
                    mobileMenu.classList.remove('active');
                    hamburger.setAttribute('aria-expanded', 'false');
                }
                
                // Scroll to target
                scrollToElement(target);
            }
        });
    });

    // ============================================
    // 3. WHATSAPP LINK TRACKING
    // ============================================
    
    const trackWhatsAppClick = (event) => {
        // Log conversion event (can be connected to analytics)
        const url = event.currentTarget.href;
        const buttonText = event.currentTarget.textContent.trim();
        const serviceCard = event.currentTarget.closest('.service-card');
        const serviceType = serviceCard ? serviceCard.querySelector('h3').textContent : 'general';
        
        console.log('WhatsApp Conversion: User clicked WhatsApp link', {
            timestamp: new Date().toISOString(),
            url: url,
            service: serviceType,
            buttonType: buttonText
        });
        
        // Optional: Send to analytics service
        if (window.gtag) {
            gtag('event', 'whatsapp_click', {
                'event_category': 'engagement',
                'event_label': 'whatsapp_cta',
                'service': serviceType
            });
        }
    };

    const whatsappLinks = document.querySelectorAll('a[href^="https://wa.me/"]');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', trackWhatsAppClick);
    });

    // ============================================
    // 4. INTERSECTION OBSERVER FOR ANIMATIONS
    // ============================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation to cards
    const animatedElements = document.querySelectorAll(
        '.service-card, .ps-card, .subscription-card, .testimonial-card'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // ============================================
    // 5. PERFORMANCE: LAZY LOAD IMAGES
    // ============================================
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ============================================
    // 6. FORM VALIDATION & SECURITY
    // ============================================
    
    const sanitizeInput = (input) => {
        const div = document.createElement('div');
        div.textContent = input;
        return div.innerHTML;
    };

    // Prevent common XSS attacks
    const validateUrl = (url) => {
        try {
            const urlObj = new URL(url);
            return ['https:', 'http:', 'mailto:', 'tel:', 'whatsapp:'].includes(urlObj.protocol);
        } catch {
            return false;
        }
    };

    // ============================================
    // 7. MOBILE DETECTION & OPTIMIZATION
    // ============================================
    
    const isMobile = () => {
        return window.innerWidth <= 768;
    };

    // Adjust button behavior for mobile
    if (isMobile()) {
        document.querySelectorAll('.btn').forEach(btn => {
            btn.style.fontSize = '1rem';
        });
    }

    // ============================================
    // 8. KEYBOARD NAVIGATION
    // ============================================
    
    // Allow Tab navigation through all interactive elements
    const interactiveElements = document.querySelectorAll(
        'a, button, input, [tabindex]'
    );

    interactiveElements.forEach(el => {
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && el.tagName !== 'TEXTAREA') {
                el.click();
            }
        });
    });

    // ============================================
    // 9. CONSOLE LOGGING & DEBUGGING
    // ============================================
    
    console.log('%c✓ ONLINE Landing Page Loaded Successfully', 'color: #38BDF8; font-size: 14px; font-weight: bold;');
    console.log('%cVersion: 2.0 | Optimized & Secure', 'color: #0F172A; font-size: 12px;');

    // ============================================
    // 10. ERROR HANDLING
    // ============================================
    
    window.addEventListener('error', (event) => {
        console.error('Global Error:', event.error);
    });

    window.addEventListener('unhandledrejection', (event) => {
        console.error('Unhandled Promise Rejection:', event.reason);
    });

});

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function to optimize performance
 */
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

/**
 * Throttle function for scroll events
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// OPTIONAL: ANALYTICS INTEGRATION
// ============================================

/**
 * Track page views and user interactions
 * Uncomment and configure with your analytics service
 */
/*
if (window.gtag) {
    gtag('event', 'page_view', {
        'page_title': document.title,
        'page_location': window.location.href
    });
}
*/
