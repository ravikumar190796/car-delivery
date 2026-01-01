// ============================================
// GSAP ANIMATIONS & SCROLL TRIGGERS
// ============================================

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initAnimations();
    initNavigation();
    initPortfolio();
    initTestimonials();
    initForm();
    initStats();
    initSmoothScroll();
});

// ============================================
// HERO SECTION ANIMATIONS
// ============================================
function initAnimations() {
    // Hero content animation
    const heroTimeline = gsap.timeline();
    
    heroTimeline
        .to('.hero-title', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out'
        })
        .to('.hero-subtitle', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out'
        }, '-=0.5')
        .to('.hero-buttons', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out'
        }, '-=0.5');

    // Section fade-in animations
    gsap.utils.toArray('.section-header').forEach((section) => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power3.out'
        });
    });

    // About section animation
    gsap.from('.about-text', {
        scrollTrigger: {
            trigger: '.about-text',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out'
    });

    // Service cards animation
    gsap.utils.toArray('.service-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out'
        });
    });

    // Stat items animation
    gsap.utils.toArray('.stat-item').forEach((stat, index) => {
        gsap.from(stat, {
            scrollTrigger: {
                trigger: stat,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'back.out(1.7)'
        });
    });

    // Form animation
    gsap.from('.submit-form', {
        scrollTrigger: {
            trigger: '.submit-form',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out'
    });

    // Footer animation
    gsap.from('.footer-content', {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out'
    });
}

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    // Navbar scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ============================================
// PORTFOLIO FILTERING
// ============================================
function initPortfolio() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach((item, index) => {
                const category = item.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    // Animate in
                    gsap.to(item, {
                        opacity: 1,
                        scale: 1,
                        duration: 0.5,
                        delay: index * 0.1,
                        ease: 'power2.out',
                        onStart: () => {
                            item.style.display = 'block';
                        }
                    });
                } else {
                    // Animate out
                    gsap.to(item, {
                        opacity: 0,
                        scale: 0.8,
                        duration: 0.3,
                        ease: 'power2.in',
                        onComplete: () => {
                            item.style.display = 'none';
                        }
                    });
                }
            });
        });
    });

    // Portfolio items scroll animation
    portfolioItems.forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out',
            onComplete: () => {
                item.classList.add('visible');
            }
        });
    });

    // Portfolio hover effects
    portfolioItems.forEach(item => {
        const playBtn = item.querySelector('.play-btn');
        
        item.addEventListener('mouseenter', () => {
            gsap.to(playBtn, {
                scale: 1,
                rotation: 360,
                duration: 0.5,
                ease: 'back.out(1.7)'
            });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(playBtn, {
                scale: 0.8,
                rotation: 0,
                duration: 0.3,
                ease: 'power2.in'
            });
        });
    });
}

// ============================================
// TESTIMONIALS SLIDER
// ============================================
function initTestimonials() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    let currentSlide = 0;
    let isTransitioning = false;

    // Show slide function
    function showSlide(index) {
        if (isTransitioning) return;
        isTransitioning = true;
    
        const currentActiveSlide = document.querySelector('.testimonial-slide.active');
        const newSlide = slides[index];
    
        if (currentActiveSlide === newSlide) {
            isTransitioning = false;
            return;
        }
    
        // Animate out current slide
        if (currentActiveSlide) {
            gsap.to(currentActiveSlide, {
                opacity: 0,
                x: -50,
                duration: 0.4,
                ease: 'power2.in',
                onComplete: () => {
                    currentActiveSlide.classList.remove('active');
                }
            });
        }
    
        // Prepare new slide (DO NOT touch display)
        gsap.set(newSlide, {
            opacity: 0,
            x: 50
        });
    
        // Activate new slide
        newSlide.classList.add('active');
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
    
        // Animate new slide in
        gsap.to(newSlide, {
            opacity: 1,
            x: 0,
            duration: 0.5,
            ease: 'power3.out',
            onComplete: () => {
                isTransitioning = false;
            }
        });
    }
    

    // Next slide
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    // Previous slide
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    // Event listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    // Auto-play slider
    let autoPlayInterval = setInterval(() => {
        if (!isTransitioning) {
            nextSlide();
        }
    }, 5000);

    // Pause on hover
    const sliderContainer = document.querySelector('.testimonials-slider');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });

        sliderContainer.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(() => {
                if (!isTransitioning) {
                    nextSlide();
                }
            }, 5000);
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && !isTransitioning) prevSlide();
        if (e.key === 'ArrowRight' && !isTransitioning) nextSlide();
    });

    // Initialize first slide
    if (slides.length > 0) {
        gsap.set(slides[0], {
            opacity: 1,
            x: 0,
            display: 'block'
        });
    }
}

// ============================================
// FORM HANDLING
// ============================================
function initForm() {
    const form = document.getElementById('submitForm');
    const formGroups = document.querySelectorAll('.form-group');

    // Input focus animations
    formGroups.forEach(group => {
        const input = group.querySelector('input, textarea');
        const label = group.querySelector('label');

        if (input && label) {
            input.addEventListener('focus', () => {
                gsap.to(label, {
                    color: '#dc2626',
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });

            input.addEventListener('blur', () => {
                if (!input.value) {
                    gsap.to(label, {
                        color: '#a0a0a0',
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                }
            });
        }
    });

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            carModel: document.getElementById('carModel').value,
            deliveryDate: document.getElementById('deliveryDate').value,
            videoLink: document.getElementById('videoLink').value,
            message: document.getElementById('message').value
        };

        // Submit button animation
        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;
        
        gsap.to(submitBtn, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut'
        });

        // Simulate form submission (replace with actual API call)
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        submitBtn.disabled = true;

        // Simulate API call delay
        setTimeout(() => {
            // Success animation
            gsap.to(submitBtn, {
                backgroundColor: '#10b981',
                duration: 0.3,
                ease: 'power2.out'
            });

            submitBtn.innerHTML = '<i class="fas fa-check"></i> Submitted Successfully!';
            
            // Reset form after 2 seconds
            setTimeout(() => {
                form.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                gsap.to(submitBtn, {
                    backgroundColor: '#dc2626',
                    duration: 0.3,
                    ease: 'power2.out'
                });

                // Show success message
                showNotification('Thank you! We\'ll contact you soon.', 'success');
            }, 2000);
        }, 1500);

        // Log form data (replace with actual API call)
        console.log('Form submitted:', formData);
    });
}

// ============================================
// STATS COUNTER ANIMATION
// ============================================
function initStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const hasSuffix = stat.textContent.includes('M') || stat.textContent.includes('K');
        const suffix = target >= 50 ? 'M' : '';
        const duration = 2000; // 2 seconds
        const steps = 60; // 60 steps for smooth animation
        const increment = target / steps;
        let current = 0;
        let stepCount = 0;

        // Create scroll trigger for each stat
        ScrollTrigger.create({
            trigger: stat,
            start: 'top 80%',
            onEnter: () => {
                const timer = setInterval(() => {
                    current += increment;
                    stepCount++;
                    
                    if (stepCount >= steps) {
                        stat.textContent = target + suffix;
                        clearInterval(timer);
                    } else {
                        stat.textContent = Math.floor(current) + suffix;
                    }
                }, duration / steps);
            },
            once: true
        });
    });
}

// ============================================
// SMOOTH SCROLLING
// ============================================
function initSmoothScroll() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Skip empty hash or just #
            if (href === '#' || href === '') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                
                gsap.to(window, {
                    duration: 1,
                    scrollTo: offsetTop,
                    ease: 'power3.inOut'
                });
            }
        });
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#dc2626'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100px);
    `;

    document.body.appendChild(notification);

    // Animate in
    gsap.to(notification, {
        opacity: 1,
        x: 0,
        duration: 0.5,
        ease: 'power3.out'
    });

    // Animate out and remove
    setTimeout(() => {
        gsap.to(notification, {
            opacity: 0,
            x: 100,
            duration: 0.5,
            ease: 'power3.in',
            onComplete: () => {
                notification.remove();
            }
        });
    }, 3000);
}

// ============================================
// PERFORMANCE OPTIMIZATIONS
// ============================================

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// ADDITIONAL INTERACTIVE FEATURES
// ============================================

// Button hover micro-interactions
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        gsap.to(this, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    btn.addEventListener('mouseleave', function() {
        gsap.to(this, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Service card hover effects
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        gsap.to(this, {
            y: -10,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    card.addEventListener('mouseleave', function() {
        gsap.to(this, {
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Parallax effect for hero section (optional)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-video-container');
    
    if (hero && scrolled < window.innerHeight) {
        gsap.to(hero, {
            y: scrolled * 0.5,
            duration: 0.1,
            ease: 'none'
        });
    }
});

// ============================================
// LOADING ANIMATION (Optional)
// ============================================
window.addEventListener('load', () => {
    // Hide any loading screen if present
    const loader = document.querySelector('.loader');
    if (loader) {
        gsap.to(loader, {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
            onComplete: () => {
                loader.style.display = 'none';
            }
        });
    }
});

