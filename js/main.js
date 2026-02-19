/**
 * ============================================
 * LAUNCHKIT AI - MAIN JAVASCRIPT
 * Modern SaaS Landing System
 * ============================================
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initThemeToggle();
    initNavigation();
    initHeroSwitcher();
    initScrollAnimations();
    initCounters();
    initPricingToggle();
    initFAQ();
    initForms();
    initModal();
    initToast();
    initSmoothScroll();
});

/**
 * ============================================
 * THEME TOGGLE
 * Dark/Light mode with localStorage persistence
 * ============================================
 */
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Check for saved theme preference or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme
    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
    } else if (!systemPrefersDark) {
        html.setAttribute('data-theme', 'light');
    }
    
    // Toggle theme on click
    themeToggle.addEventListener('click', function() {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Show toast notification
        showToast(`Switched to ${newTheme} mode`, 'info');
    });
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (!localStorage.getItem('theme')) {
            html.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        }
    });
}

/**
 * ============================================
 * NAVIGATION
 * Sticky navbar, mobile menu, scroll effects
 * ============================================
 */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = mobileMenu.querySelectorAll('a');
    
    // Sticky navbar on scroll
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar on scroll direction (optional)
        // if (currentScroll > lastScroll && currentScroll > 500) {
        //     navbar.style.transform = 'translateY(-100%)';
        // } else {
        //     navbar.style.transform = 'translateY(0)';
        // }
        
        lastScroll = currentScroll;
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu on link click
    mobileLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close mobile menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/**
 * ============================================
 * HERO SWITCHER
 * Toggle between different hero sections
 * ============================================
 */
function initHeroSwitcher() {
    const heroTabs = document.querySelectorAll('.hero-tab');
    const heroes = document.querySelectorAll('.hero');
    
    heroTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            const targetHero = this.getAttribute('data-hero');
            
            // Update active tab
            heroTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Update active hero
            heroes.forEach(function(hero) {
                hero.classList.remove('active');
                if (hero.id === `hero-${targetHero}`) {
                    hero.classList.add('active');
                    // Re-trigger animations
                    hero.querySelectorAll('.animate-fade-in, .animate-fade-in-up').forEach(function(el) {
                        el.style.animation = 'none';
                        el.offsetHeight; // Trigger reflow
                        el.style.animation = '';
                    });
                }
            });
        });
    });
}

/**
 * ============================================
 * SCROLL ANIMATIONS
 * Reveal elements on scroll with Intersection Observer
 * ============================================
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    // Check if Intersection Observer is supported
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    // Add delay if specified
                    const delay = entry.target.getAttribute('data-delay');
                    if (delay) {
                        setTimeout(function() {
                            entry.target.classList.add('revealed');
                        }, parseInt(delay));
                    } else {
                        entry.target.classList.add('revealed');
                    }
                    
                    // Unobserve after animation
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(function(el) {
            observer.observe(el);
        });
    } else {
        // Fallback for older browsers
        animatedElements.forEach(function(el) {
            el.classList.add('revealed');
        });
    }
}

/**
 * ============================================
 * ANIMATED COUNTERS
 * Count up animation for statistics
 * ============================================
 */
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseFloat(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const isDecimal = target % 1 !== 0;
                const startTime = performance.now();
                
                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // Easing function (ease-out)
                    const easeOut = 1 - Math.pow(1 - progress, 3);
                    const currentValue = target * easeOut;
                    
                    if (isDecimal) {
                        counter.textContent = currentValue.toFixed(1);
                    } else {
                        counter.textContent = Math.floor(currentValue).toLocaleString();
                    }
                    
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                }
                
                requestAnimationFrame(updateCounter);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(function(counter) {
        observer.observe(counter);
    });
}

/**
 * ============================================
 * PRICING TOGGLE
 * Switch between monthly and yearly pricing
 * ============================================
 */
function initPricingToggle() {
    const toggle = document.getElementById('pricingToggle');
    const prices = document.querySelectorAll('.price');
    const monthlyLabel = document.querySelector('.toggle-label[data-period="monthly"]');
    const yearlyLabel = document.querySelector('.toggle-label[data-period="yearly"]');
    
    let isYearly = false;
    
    toggle.addEventListener('click', function() {
        isYearly = !isYearly;
        toggle.classList.toggle('active', isYearly);
        
        // Update active label
        monthlyLabel.classList.toggle('active', !isYearly);
        yearlyLabel.classList.toggle('active', isYearly);
        
        // Update prices with animation
        prices.forEach(function(price) {
            const monthly = price.getAttribute('data-monthly');
            const yearly = price.getAttribute('data-yearly');
            
            // Add animation
            price.style.transform = 'translateY(-10px)';
            price.style.opacity = '0';
            
            setTimeout(function() {
                price.textContent = isYearly ? yearly : monthly;
                price.style.transform = 'translateY(0)';
                price.style.opacity = '1';
            }, 150);
        });
    });
    
    // Set initial state
    monthlyLabel.classList.add('active');
}

/**
 * ============================================
 * FAQ ACCORDION
 * Expandable FAQ items
 * ============================================
 */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(function(item) {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other items (optional - comment out for multi-open)
            faqItems.forEach(function(otherItem) {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active', !isActive);
        });
    });
}

/**
 * ============================================
 * FORM VALIDATION & HANDLING
 * Basic validation and submission handling
 * ============================================
 */
function initForms() {
    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            if (validateEmail(email)) {
                // Simulate submission
                showToast('Thanks for subscribing! 🎉', 'success');
                this.reset();
            } else {
                showToast('Please enter a valid email address', 'error');
            }
        });
    }
    
    // Signup form (modal)
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Clear previous errors
            this.querySelectorAll('input').forEach(input => input.classList.remove('error'));
            
            let isValid = true;
            
            if (!name.trim()) {
                document.getElementById('name').classList.add('error');
                isValid = false;
            }
            
            if (!validateEmail(email)) {
                document.getElementById('email').classList.add('error');
                isValid = false;
            }
            
            if (password.length < 8) {
                document.getElementById('password').classList.add('error');
                isValid = false;
            }
            
            if (isValid) {
                showToast('Account created successfully! 🎉', 'success');
                closeModal();
                this.reset();
            } else {
                showToast('Please fix the errors in the form', 'error');
                // Add shake animation
                this.classList.add('shake');
                setTimeout(() => this.classList.remove('shake'), 500);
            }
        });
    }
    
    // Email capture forms in hero
    const emailCaptures = document.querySelectorAll('.email-capture');
    emailCaptures.forEach(function(form) {
        const btn = form.querySelector('button');
        const input = form.querySelector('input');
        
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const email = input.value;
            
            if (validateEmail(email)) {
                showToast('Welcome aboard! Check your email to get started.', 'success');
                input.value = '';
            } else {
                showToast('Please enter a valid email address', 'error');
            }
        });
    });
}

// Email validation helper
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * ============================================
 * MODAL
 * Popup modal functionality
 * ============================================
 */
let modalOverlay, modal, modalClose;

function initModal() {
    modalOverlay = document.getElementById('modalOverlay');
    modal = document.getElementById('modal');
    modalClose = document.getElementById('modalClose');
    
    // Open modal on CTA clicks (customize selectors as needed)
    const modalTriggers = document.querySelectorAll('[data-modal="signup"]');
    modalTriggers.forEach(function(trigger) {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    });
    
    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    // Close on overlay click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }
    
    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
}

function openModal() {
    if (modalOverlay) {
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Make functions globally available
window.openModal = openModal;
window.closeModal = closeModal;

/**
 * ============================================
 * TOAST NOTIFICATIONS
 * Show toast messages
 * ============================================
 */
let toastContainer;

function initToast() {
    toastContainer = document.getElementById('toastContainer');
}

function showToast(message, type = 'info', duration = 4000) {
    if (!toastContainer) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✓',
        error: '✗',
        warning: '⚠',
        info: 'ℹ'
    };
    
    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${message}</span>
        <span class="toast-close">&times;</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Close button
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', function() {
        removeToast(toast);
    });
    
    // Auto remove after duration
    setTimeout(function() {
        removeToast(toast);
    }, duration);
}

function removeToast(toast) {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(function() {
        toast.remove();
    }, 300);
}

// Make toast function globally available
window.showToast = showToast;

/**
 * ============================================
 * SMOOTH SCROLL
 * Smooth scrolling for anchor links
 * ============================================
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * ============================================
 * UTILITY FUNCTIONS
 * Helper functions
 * ============================================
 */

// Debounce function for performance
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

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * ============================================
 * PARALLAX EFFECT (Optional)
 * Subtle parallax on mouse move
 * ============================================
 */
function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    if (parallaxElements.length === 0) return;
    
    document.addEventListener('mousemove', throttle(function(e) {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;
        
        parallaxElements.forEach(function(element) {
            const speed = element.getAttribute('data-parallax') || 20;
            const x = mouseX * speed;
            const y = mouseY * speed;
            
            element.style.transform = `translate(${x}px, ${y}px)`;
        });
    }, 16));
}

/**
 * ============================================
 * CURSOR EFFECT (Optional)
 * Custom cursor for desktop
 * ============================================
 */
function initCustomCursor() {
    // Only enable on non-touch devices
    if ('ontouchstart' in window) return;
    
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', function(e) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Add hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .feature-card, .pricing-card');
    interactiveElements.forEach(function(el) {
        el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
    });
}

/**
 * ============================================
 * LAZY LOADING IMAGES (If needed)
 * ============================================
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const image = entry.target;
                    image.src = image.getAttribute('data-src');
                    image.removeAttribute('data-src');
                    imageObserver.unobserve(image);
                }
            });
        });
        
        images.forEach(function(image) {
            imageObserver.observe(image);
        });
    } else {
        // Fallback
        images.forEach(function(image) {
            image.src = image.getAttribute('data-src');
        });
    }
}

/**
 * ============================================
 * COPY TO CLIPBOARD
 * Utility for copying text
 * ============================================
 */
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function() {
            showToast('Copied to clipboard!', 'success');
        }).catch(function() {
            showToast('Failed to copy', 'error');
        });
    } else {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Copied to clipboard!', 'success');
    }
}

window.copyToClipboard = copyToClipboard;

/**
 * ============================================
 * KEYBOARD NAVIGATION
 * Accessibility improvements
 * ============================================
 */
document.addEventListener('keydown', function(e) {
    // Skip link functionality
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-nav');
});

// Add focus styles for keyboard navigation
const style = document.createElement('style');
style.textContent = `
    .keyboard-nav *:focus {
        outline: 2px solid var(--accent-purple) !important;
        outline-offset: 2px;
    }
`;
document.head.appendChild(style);
