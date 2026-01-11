// ===========================
// Modern Portfolio JavaScript
// Clean & Performant - No Heavy Animations
// ===========================

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Navbar background change and scroll indicator on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const indicator = document.querySelector('.scroll-indicator');
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;
    
    // Update navbar style
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(17, 34, 64, 0.95)';
        navbar.style.boxShadow = '0 8px 40px rgba(100, 255, 218, 0.3)';
    } else {
        navbar.style.background = 'rgba(17, 34, 64, 0.9)';
        navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.4)';
    }
    
    // Update scroll indicator
    if (indicator) {
        indicator.style.transform = `scaleX(${progress})`;
    }
});

// Contact section hover effects
const infoItems = document.querySelectorAll('.info-item');
infoItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.querySelector('i').style.transform = 'scale(1.2)';
    });
    item.addEventListener('mouseleave', () => {
        item.querySelector('i').style.transform = 'scale(1)';
    });
});

// Simple fade-in animation on scroll using Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections for fade-in effect
const animatedElements = document.querySelectorAll('.skill-card, .service-card, .stat-card, .about-content, .section-title');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add smooth icon transitions for cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.skill-card, .service-card, .stat-card');
    
    cards.forEach(card => {
        const icon = card.querySelector('i');
        
        card.addEventListener('mouseenter', () => {
            if (icon) {
                icon.style.transition = 'all 0.3s ease';
            }
        });
    });
});

// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navbar = document.querySelector('.navbar');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
        navbar.classList.toggle('menu-open');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            navbar.classList.remove('menu-open');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target)) {
            navLinks.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            navbar.classList.remove('menu-open');
        }
    });
}

console.log('✨ Modern Portfolio Loaded - Clean & Beautiful!');