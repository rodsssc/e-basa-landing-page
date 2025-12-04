// index.js - Complete script for E-Basa landing page

document.addEventListener('DOMContentLoaded', function() {
    // ===== MOBILE NAVIGATION TOGGLE =====
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu && hamburger && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ===== STICKY NAVBAR ON SCROLL =====
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    if (navbar) {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        });
    }

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            // Skip if href is just "#"
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== SCROLL ANIMATIONS =====
    const animateElements = document.querySelectorAll('[data-animate]');

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    animateElements.forEach(el => {
        observer.observe(el);
    });

    // ===== BACK TO TOP BUTTON =====
    const backToTopButton = document.getElementById('back-to-top');

    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ===== FEATURE CARDS HOVER EFFECT =====
    const featureCards = document.querySelectorAll('.feature-card');

    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // ===== SCREENSHOT CARDS TILT EFFECT =====
    const screenshotCards = document.querySelectorAll('.screenshot-mockup');

    screenshotCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    // ===== STEP CARDS ANIMATION ON SCROLL =====
    const stepCards = document.querySelectorAll('.step-card');

    stepCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });

    // ===== HERO STATS COUNTER ANIMATION =====
    const statItems = document.querySelectorAll('.stat-item');
    let statsAnimated = false;

    if (statItems.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsAnimated) {
                    statItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = '0';
                            item.style.transform = 'translateY(20px)';
                            
                            setTimeout(() => {
                                item.style.transition = 'all 0.5s ease';
                                item.style.opacity = '1';
                                item.style.transform = 'translateY(0)';
                            }, 50);
                        }, index * 150);
                    });
                    statsAnimated = true;
                }
            });
        }, { threshold: 0.5 });

        statItems.forEach(item => {
            statsObserver.observe(item);
        });
    }

    // ===== DOWNLOAD BUTTON RIPPLE EFFECT =====
    const downloadButtons = document.querySelectorAll('.btn-download, .btn-primary');

    downloadButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Only prevent default for anchor links
            if (this.getAttribute('href') && this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
            }
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.width = '100px';
            ripple.style.height = '100px';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.5)';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.transform = 'translate(-50%, -50%) scale(0)';
            ripple.style.transition = 'transform 0.6s, opacity 0.6s';
            ripple.style.pointerEvents = 'none';
            ripple.style.opacity = '1';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.style.transform = 'translate(-50%, -50%) scale(4)';
                ripple.style.opacity = '0';
            }, 10);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Log download click
            console.log('Download button clicked - APK download starting...');
        });
    });

    // ===== PHONE MOCKUP PARALLAX EFFECT (DESKTOP ONLY) =====
    if (window.innerWidth > 768) {
        const phoneMockup = document.querySelector('.phone-mockup');
        
        if (phoneMockup) {
            let ticking = false;
            
            document.addEventListener('mousemove', (e) => {
                if (!ticking) {
                    window.requestAnimationFrame(() => {
                        const { clientX, clientY } = e;
                        const { innerWidth, innerHeight } = window;
                        
                        const xPercent = (clientX / innerWidth - 0.5) * 10;
                        const yPercent = (clientY / innerHeight - 0.5) * 10;
                        
                        phoneMockup.style.transform = `translate(${xPercent}px, ${yPercent}px)`;
                        
                        ticking = false;
                    });
                    
                    ticking = true;
                }
            });
        }
    }

    // ===== KEYBOARD ACCESSIBILITY =====
    document.addEventListener('keydown', (e) => {
        // ESC key closes mobile menu
        if (e.key === 'Escape') {
            if (navMenu && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
        
        // Tab navigation enhancement
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });

    // ===== ADD FOCUS STYLES FOR KEYBOARD NAVIGATION =====
    const style = document.createElement('style');
    style.textContent = `
        body.keyboard-nav *:focus {
            outline: 3px solid #667eea !important;
            outline-offset: 2px !important;
        }
        
        /* Add smooth transitions for all interactive elements */
        a, button, .btn, .nav-link, .feature-card, .screenshot-card {
            transition: all 0.3s ease !important;
        }
        
        /* Preload animations */
        [data-animate] {
            transition: opacity 0.6s ease, transform 0.6s ease !important;
        }
    `;
    document.head.appendChild(style);

    // ===== PERFORMANCE: THROTTLE SCROLL EVENTS =====
    function throttle(func, wait) {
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

    // Apply throttling to scroll-based animations
    const throttledScroll = throttle(() => {
        // Update any scroll-dependent elements here
    }, 100);

    window.addEventListener('scroll', throttledScroll);

    // ===== PAGE LOAD ANIMATION =====
    window.addEventListener('load', () => {
        // Remove loading class if you add a loading screen
        document.body.classList.add('loaded');
        
        // Animate hero content on load
        const heroText = document.querySelector('.hero-text');
        const heroImage = document.querySelector('.hero-image');
        
        if (heroText && heroImage) {
            heroText.style.opacity = '0';
            heroText.style.transform = 'translateY(30px)';
            heroImage.style.opacity = '0';
            heroImage.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                heroText.style.transition = 'all 0.8s ease';
                heroText.style.opacity = '1';
                heroText.style.transform = 'translateY(0)';
            }, 200);
            
            setTimeout(() => {
                heroImage.style.transition = 'all 0.8s ease';
                heroImage.style.opacity = '1';
                heroImage.style.transform = 'translateY(0)';
            }, 400);
        }
    });

    // ===== PREVENT ZOOM ON DOUBLE TAP (MOBILE) =====
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);

    // ===== TOUCH DEVICE DETECTION =====
    function isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    }

    // Remove hover effects on touch devices
    if (isTouchDevice()) {
        document.body.classList.add('touch-device');
    }

    // ===== CONSOLE EASTER EGG =====
    console.log('%cE-Basa 📖', 'font-size: 32px; font-weight: bold; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
    console.log('%cBasahin, Unawain, Umangat!', 'font-size: 16px; color: #667eea; font-weight: 600;');
    console.log('%c\n🎯 Built for Filipino Students\n📱 Offline-ready educational app\n💜 Made with love and passion\n', 'font-size: 12px; color: #636e72; line-height: 1.8;');
    console.log('%c\n✨ Ready to use - No configuration needed!', 'font-size: 14px; font-weight: bold; color: #667eea;');

    // ===== RESET ANIMATIONS ON WINDOW RESIZE =====
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            // Reset any layout-dependent animations here
        }, 250);
    });

    // ===== ERROR HANDLING =====
    window.addEventListener('error', (e) => {
        console.error('Error occurred:', e.error);
    });

    // ===== INITIALIZE ALL COMPONENTS =====
    console.log('E-Basa landing page initialized successfully! 🚀');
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

// Format bytes for download size display
function formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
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

// Add these functions to window for debugging if needed
window.EBasaUtils = {
    formatBytes,
    isInViewport,
    debounce
};