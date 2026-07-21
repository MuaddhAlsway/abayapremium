/* ============================================
   Collection Page Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initLoadingScreen();
    initHeader();
    initFilters();
    initProductHover();
    initAnimations();
});

/* Loading Screen */
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 1800);
    });
    
    setTimeout(() => {
        if (!loadingScreen.classList.contains('hidden')) {
            loadingScreen.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    }, 3000);
}

/* Header */
function initHeader() {
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* Filters */
function initFilters() {
    const filterSelects = document.querySelectorAll('.filter-select');
    
    filterSelects.forEach(select => {
        select.addEventListener('change', () => {
            // Simulate filter animation
            const products = document.querySelectorAll('.product-card');
            
            gsap.to(products, {
                opacity: 0,
                y: 20,
                duration: 0.3,
                stagger: 0.05,
                onComplete: () => {
                    gsap.to(products, {
                        opacity: 1,
                        y: 0,
                        duration: 0.4,
                        stagger: 0.08,
                        ease: 'power3.out'
                    });
                }
            });
        });
    });
}

/* Product Hover Effects */
function initProductHover() {
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        const image = product.querySelector('.product-image-placeholder');
        const quickView = product.querySelector('.product-quick-view');
        
        product.addEventListener('mouseenter', () => {
            gsap.to(image, {
                scale: 1.05,
                duration: 0.6,
                ease: 'power2.out'
            });
            
            gsap.to(quickView, {
                y: 0,
                opacity: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        product.addEventListener('mouseleave', () => {
            gsap.to(image, {
                scale: 1,
                duration: 0.6,
                ease: 'power2.out'
            });
            
            gsap.to(quickView, {
                y: '100%',
                opacity: 0,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
}

/* Animations */
function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero content reveal
    gsap.from('.collection-hero-content > *', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.3
    });
    
    // Products reveal
    gsap.from('.product-card', {
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.collection-products',
            start: 'top 80%'
        }
    });
    
    // Collection story
    gsap.from('.collection-story-image', {
        opacity: 0,
        x: -40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.collection-story',
            start: 'top 80%'
        }
    });
    
    gsap.from('.collection-story-content', {
        opacity: 0,
        x: 40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.collection-story',
            start: 'top 80%'
        }
    });
    
    // Filter bar sticky effect
    ScrollTrigger.create({
        trigger: '.collection-filter',
        start: 'top 72px',
        endTrigger: '.footer',
        end: 'top top',
        pin: true,
        pinSpacing: false
    });
}
