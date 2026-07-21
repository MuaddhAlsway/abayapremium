/* ============================================
   Product Detail Page Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initLoadingScreen();
    initHeader();
    initProductGallery();
    initSizeSelection();
    initColorSelection();
    initAccordion();
    initAddToBag();
    initWishlist();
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

/* Product Gallery */
function initProductGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.querySelector('.product-main-image .product-image-placeholder');
    
    const gradients = [
        'linear-gradient(180deg, #e7ded1 0%, #d9c7a3 100%)',
        'linear-gradient(180deg, #d9c7a3 0%, #c8a96b 100%)',
        'linear-gradient(180deg, #c8a96b 0%, #b8964f 100%)',
        'linear-gradient(180deg, #f7f4ef 0%, #e7ded1 100%)'
    ];
    
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            
            gsap.to(mainImage, {
                opacity: 0,
                duration: 0.3,
                onComplete: () => {
                    mainImage.style.background = gradients[index];
                    gsap.to(mainImage, {
                        opacity: 1,
                        duration: 0.3
                    });
                }
            });
        });
    });
}

/* Size Selection */
function initSizeSelection() {
    const sizeBtns = document.querySelectorAll('.size-btn');
    
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

/* Color Selection */
function initColorSelection() {
    const colorBtns = document.querySelectorAll('.color-btn');
    const selectedColorText = document.querySelector('.selected-color');
    const colors = ['Ivory Sand', 'Obsidian Black', 'Champagne Gold', 'Pearl White'];
    
    colorBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            colorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedColorText.textContent = colors[index];
        });
    });
}

/* Accordion */
function initAccordion() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            accordionItems.forEach(i => i.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

/* Add to Bag */
function initAddToBag() {
    const addBtn = document.querySelector('.btn-add-to-bag');
    
    addBtn.addEventListener('click', () => {
        const originalText = addBtn.textContent;
        addBtn.textContent = 'Added to Bag';
        addBtn.style.background = 'var(--color-gold)';
        
        gsap.from(addBtn, {
            scale: 0.95,
            duration: 0.2,
            ease: 'back.out(1.7)'
        });
        
        setTimeout(() => {
            addBtn.textContent = originalText;
            addBtn.style.background = '';
        }, 2000);
    });
}

/* Wishlist */
function initWishlist() {
    const wishlistBtn = document.querySelector('.btn-wishlist');
    let isWishlisted = false;
    
    wishlistBtn.addEventListener('click', () => {
        isWishlisted = !isWishlisted;
        
        if (isWishlisted) {
            wishlistBtn.style.background = 'var(--color-gold)';
            wishlistBtn.style.borderColor = 'var(--color-gold)';
            wishlistBtn.style.color = 'var(--color-ivory)';
        } else {
            wishlistBtn.style.background = '';
            wishlistBtn.style.borderColor = '';
            wishlistBtn.style.color = '';
        }
        
        gsap.from(wishlistBtn, {
            scale: 0.8,
            duration: 0.3,
            ease: 'back.out(1.7)'
        });
    });
}

/* Animations */
function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);
    
    // Product info reveal
    gsap.from('.product-info-detail > *', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.3
    });
    
    // Gallery reveal
    gsap.from('.product-gallery', {
        opacity: 0,
        x: -30,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2
    });
    
    // Related products
    gsap.from('.related-products .product-card', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.related-products',
            start: 'top 80%'
        }
    });
}
