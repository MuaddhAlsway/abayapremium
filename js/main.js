/* ============================================
   AYRAH Luxury Abaya House
   Premium Animation System
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);
    
    // Initialize loading screen
    initLoadingScreen();
    
    // Initialize all animations
    initHeader();
    initHeroAnimations();
    initScrollAnimations();
    initParallaxEffects();
    initSmoothScroll();
    initFormInteractions();
});

/* ============================================
   LOADING SCREEN
   ============================================ */
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 1800);
    });
    
    // Fallback - hide after 3 seconds even if load event doesn't fire
    setTimeout(() => {
        if (!loadingScreen.classList.contains('hidden')) {
            loadingScreen.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    }, 3000);
}

/* ============================================
   HEADER SCROLL EFFECT
   ============================================ */
function initHeader() {
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

/* ============================================
   HERO ANIMATIONS
   ============================================ */
function initHeroAnimations() {
    const heroTl = gsap.timeline({ delay: 0.5 });
    
    // Hero background zoom
    heroTl.to('.hero-image', {
        scale: 1,
        duration: 2,
        ease: 'power2.out'
    });
    
    // Hero content reveal
    heroTl.to('.hero-tagline', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
    }, '-=1.5');
    
    heroTl.to('.hero-title', {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out'
    }, '-=1');
    
    heroTl.to('.hero-subtitle', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.8');
    
    heroTl.to('.hero-cta', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.6');
    
    heroTl.to('.hero-scroll', {
        opacity: 0.7,
        duration: 1,
        ease: 'power2.out'
    }, '-=0.4');
    
    // Hero parallax on scroll
    gsap.to('.hero-image', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });
}

/* ============================================
   SCROLL REVEAL ANIMATIONS
   ============================================ */
function initScrollAnimations() {
    // Reveal text animations
    gsap.utils.toArray('.reveal-text').forEach((element) => {
        gsap.to(element, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });
    
    // Reveal up animations
    gsap.utils.toArray('.reveal-up').forEach((element, index) => {
        gsap.to(element, {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });
    
    // Reveal left animations
    gsap.utils.toArray('.reveal-left').forEach((element) => {
        gsap.to(element, {
            opacity: 1,
            x: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    });
    
    // Reveal right animations
    gsap.utils.toArray('.reveal-right').forEach((element) => {
        gsap.to(element, {
            opacity: 1,
            x: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    });
    
    // Stagger animations for grid items
    animateGrid('.trust-grid .trust-item', 0.15);
    animateGrid('.collections-grid .collection-card', 0.2);
    animateGrid('.products-grid .product-card', 0.15);
    animateGrid('.craftsmanship-grid .craftsmanship-item', 0.15);
    animateGrid('.testimonials-grid .testimonial-card', 0.2);
    animateGrid('.instagram-grid .instagram-item', 0.1);
}

function animateGrid(selector, staggerDelay) {
    const elements = gsap.utils.toArray(selector);
    
    if (elements.length === 0) return;
    
    gsap.from(elements, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: staggerDelay,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: elements[0].parentElement,
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });
}

/* ============================================
   PARALLAX EFFECTS
   ============================================ */
function initParallaxEffects() {
    // Story image parallax
    gsap.to('.story-image-placeholder', {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
            trigger: '.story-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });
    
    // Editorial background parallax
    gsap.to('.editorial-background', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
            trigger: '.editorial-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });
    
    // Craftsmanship background subtle movement
    gsap.to('.craftsmanship-background', {
        xPercent: 10,
        ease: 'none',
        scrollTrigger: {
            trigger: '.craftsmanship-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });
    
    // Hero scroll indicator fade out
    gsap.to('.hero-scroll', {
        opacity: 0,
        scrollTrigger: {
            trigger: '.hero',
            start: 'center center',
            end: 'bottom center',
            scrub: true
        }
    });
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */
function initSmoothScroll() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   FORM INTERACTIONS
   ============================================ */
function initFormInteractions() {
    // VIP form submission
    const vipForm = document.querySelector('.vip-form');
    if (vipForm) {
        vipForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = vipForm.querySelector('input[type="email"]').value;
            
            // Animate button
            const btn = vipForm.querySelector('.btn');
            const originalText = btn.textContent;
            btn.textContent = 'Welcome!';
            btn.style.background = '#C8A96B';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                vipForm.reset();
            }, 2000);
        });
    }
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = newsletterForm.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = 'Subscribed!';
            
            setTimeout(() => {
                btn.textContent = originalText;
                newsletterForm.reset();
            }, 2000);
        });
    }
    
    // Input focus animations
    document.querySelectorAll('input[type="email"]').forEach(input => {
        input.addEventListener('focus', () => {
            gsap.to(input, {
                scale: 1.02,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        input.addEventListener('blur', () => {
            gsap.to(input, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
}

/* ============================================
   CURSOR EFFECT (Optional - for desktop)
   ============================================ */
function initCursorEffect() {
    // Only on desktop
    if (window.innerWidth > 1024) {
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        document.body.appendChild(cursor);
        
        // Add cursor styles
        const style = document.createElement('style');
        style.textContent = `
            .custom-cursor {
                position: fixed;
                width: 20px;
                height: 20px;
                border: 1px solid var(--color-gold);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                transition: transform 0.1s ease, opacity 0.3s ease;
                transform: translate(-50%, -50%);
                opacity: 0;
            }
            
            .custom-cursor.active {
                opacity: 1;
            }
            
            .custom-cursor.hover {
                transform: translate(-50%, -50%) scale(1.5);
                background: rgba(200, 169, 107, 0.1);
            }
        `;
        document.head.appendChild(style);
        
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            cursor.classList.add('active');
        });
        
        document.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
        });
        
        // Hover effect on interactive elements
        document.querySelectorAll('a, button, .collection-card, .product-card, .instagram-item').forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });
    }
}

/* ============================================
   PERFORMANCE OPTIMIZATION
   ============================================ */
// Debounce function for scroll events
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

// Lazy load images (if real images were added)
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

/* ============================================
   PAGE LOAD ANIMATION
   ============================================ */
window.addEventListener('load', () => {
    // Fade in body
    gsap.from('body', {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out'
    });
    
    // Initialize cursor effect
    initCursorEffect();
    
    // Initialize lazy loading
    initLazyLoading();
});
