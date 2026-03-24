// Initialize GSAP and ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (mobileMenuToggle && mainNav) {
    mobileMenuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Smooth scrolling for navigation links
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

// Header scroll effect
const header = document.querySelector('.hero-header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    if (window.scrollY > lastScrollY && window.scrollY > 100) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    lastScrollY = window.scrollY;
});

// Reveal animations on scroll
const revealElements = document.querySelectorAll('.reveal-up');
revealElements.forEach((element, index) => {
    gsap.fromTo(element,
        {
            opacity: 0,
            y: 50
        },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            }
        }
    );
});

// Hero section animations
const heroTimeline = gsap.timeline();

heroTimeline
    .from('.hero-badge', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out'
    })
    .from('.hero-title', {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: 'power3.out'
    }, '-=0.6')
    .from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.6')
    .from('.hero-actions', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.6')
    .from('.hero-testimonial', {
        opacity: 0,
        x: -50,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.6')
    .from('.floating-orb', {
        opacity: 0,
        scale: 0,
        duration: 1.5,
        ease: 'elastic.out(1, 0.5)',
        stagger: 0.2
    }, '-=1')
    .from('.circular-pattern', {
        opacity: 0,
        scale: 0.8,
        rotation: -180,
        duration: 1.5,
        ease: 'power3.out'
    }, '-=1');

// Floating orbs animation
gsap.to('.orb-1', {
    y: -20,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut'
});

gsap.to('.orb-2', {
    y: -15,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
    delay: 1
});

gsap.to('.orb-3', {
    y: -25,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
    delay: 0.5
});

// Solution cards hover effects
const solutionCards = document.querySelectorAll('.solution-card');
solutionCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, {
            y: -10,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Trust cards animation
const trustCards = document.querySelectorAll('.trust-card');
if (trustCards.length) {
    gsap.set(trustCards, { opacity: 1, y: 0 });

    ScrollTrigger.create({
        trigger: '.trust-grid',
        start: 'top 80%',
        onEnter: () => {
            gsap.fromTo(trustCards,
                { y: 24 },
                {
                    y: 0,
                    duration: 0.7,
                    stagger: 0.08,
                    ease: 'power3.out',
                    overwrite: 'auto'
                }
            );
        }
    });
}

// Testimonial slider
const testimonialItems = document.querySelectorAll('.testimonial-item');
const prevBtn = document.querySelector('.nav-btn.prev');
const nextBtn = document.querySelector('.nav-btn.next');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialItems.forEach((item, i) => {
        gsap.to(item, {
            opacity: i === index ? 1 : 0,
            x: i === index ? 0 : (i < index ? -50 : 50),
            duration: 0.5,
            ease: 'power2.out'
        });
        item.classList.toggle('active', i === index);
    });
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial - 1 + testimonialItems.length) % testimonialItems.length;
        showTestimonial(currentTestimonial);
    });
    
    nextBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial + 1) % testimonialItems.length;
        showTestimonial(currentTestimonial);
    });
}

// Pricing cards hover effect
const pricingCards = document.querySelectorAll('.pricing-card');
pricingCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, {
            y: -10,
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Billing toggle
const toggleBtns = document.querySelectorAll('.toggle-btn');
toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        toggleBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Add animation effect
        gsap.from('.pricing-card', {
            opacity: 0,
            y: 30,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out'
        });
    });
});

// Contact form animations
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        gsap.to(input, {
            borderColor: '#818cf8',
            boxShadow: '0 0 0 3px rgba(129, 140, 248, 0.1)',
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    input.addEventListener('blur', () => {
        gsap.to(input, {
            borderColor: 'rgba(255, 255, 255, 0.1)',
            boxShadow: 'none',
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-visual');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// Button ripple effect
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Logo grid animation on scroll
ScrollTrigger.create({
    trigger: '.logo-grid',
    start: 'top 80%',
    onEnter: () => {
        gsap.from('.logo-placeholder', {
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            stagger: 0.1,
            ease: 'back.out(1.7)'
        });
    }
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Add success animation
        gsap.to('.contact-form', {
            scale: 0.98,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut',
            onComplete: () => {
                // Show success message (you can customize this)
                const successMessage = document.createElement('div');
                successMessage.className = 'success-message';
                successMessage.textContent = 'Message sent successfully!';
                successMessage.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: linear-gradient(135deg, #818cf8, #c084fc);
                    color: white;
                    padding: 15px 25px;
                    border-radius: 10px;
                    font-weight: 600;
                    z-index: 10000;
                    transform: translateX(100%);
                `;
                
                document.body.appendChild(successMessage);
                
                gsap.to(successMessage, {
                    x: 0,
                    duration: 0.5,
                    ease: 'power3.out',
                    onComplete: () => {
                        setTimeout(() => {
                            gsap.to(successMessage, {
                                x: '100%',
                                duration: 0.5,
                                ease: 'power3.in',
                                onComplete: () => {
                                    successMessage.remove();
                                }
                            });
                        }, 3000);
                    }
                });
                
                contactForm.reset();
            }
        });
    });
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Add CSS for animation classes
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .animate-in {
        animation: fadeInUp 0.8s ease-out forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .main-nav.active {
        display: flex !important;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(10, 14, 39, 0.95);
        backdrop-filter: blur(20px);
        padding: 2rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
`;
document.head.appendChild(animationStyles);

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Start hero animations
    heroTimeline.play();
    
    // Add loading animation
    gsap.from('body', {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out'
    });
});

// Copy button functionality (keeping existing functionality)
document.querySelectorAll('.copy-btn').forEach((button) => {
    button.addEventListener('click', async () => {
        const explicitText = button.dataset.copyText;
        const targetSelector = button.dataset.copyTarget;
        const targetNode = targetSelector ? document.querySelector(targetSelector) : null;
        const copyText = explicitText || (targetNode ? targetNode.textContent.trim() : '');

        if (!copyText) return;

        try {
            await navigator.clipboard.writeText(copyText);
            const initial = button.textContent;
            button.textContent = 'Copied!';
            
            // Add success animation
            gsap.to(button, {
                scale: 1.1,
                duration: 0.2,
                yoyo: true,
                repeat: 1,
                ease: 'power2.inOut'
            });
            
            setTimeout(() => {
                button.textContent = initial;
            }, 2000);
        } catch (error) {
            button.textContent = 'Failed';
            setTimeout(() => {
                button.textContent = 'Copy';
            }, 2000);
        }
    });
});

// Toggle visibility functionality (keeping existing functionality)
document.querySelectorAll('.toggle-visibility').forEach((button) => {
    button.addEventListener('click', () => {
        const next = button.dataset.state === 'public' ? 'private' : 'public';
        button.dataset.state = next;
        const isPublic = next === 'public';
        button.innerHTML = isPublic
            ? '<i class="fas fa-eye"></i>'
            : '<i class="fas fa-eye-slash"></i>';
        button.setAttribute('aria-label', isPublic ? 'Public' : 'Private');
        button.setAttribute('title', isPublic ? 'Public' : 'Private');
        
        // Add toggle animation
        gsap.to(button, {
            rotation: 360,
            duration: 0.5,
            ease: 'power2.inOut'
        });
    });
});

// URL generation functionality (keeping existing functionality)
const generateButton = document.querySelector('#generateBtn');
const longUrlInput = document.querySelector('#long-url');
const resultNode = document.querySelector('#resultUrl');

if (generateButton && longUrlInput && resultNode) {
    generateButton.addEventListener('click', () => {
        if (!longUrlInput.value.trim()) return;

        // Add loading animation
        gsap.to(generateButton, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut'
        });

        const token = Math.random().toString(36).slice(2, 8);
        const shortUrl = `https://sho.rt/${token}`;
        
        // Animate result appearance
        gsap.fromTo(resultNode, 
            { opacity: 0, y: 20 },
            { 
                opacity: 1, 
                y: 0,
                duration: 0.5,
                ease: 'power2.out',
                onComplete: () => {
                    resultNode.textContent = shortUrl;
                }
            }
        );
    });
}
