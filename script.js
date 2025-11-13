// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    // Initialize all components
    initMobileMenu();
    initSmoothScrolling();
    initScrollEffects();
    initFormHandling();
    initBackToTop();
    initAnimations();
    initProjectModals();
}

// Mobile Menu Toggle
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.innerHTML = navLinks.classList.contains('active') ? 
                '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active navigation link
                updateActiveNavLink(targetId);
            }
        });
    });
}

// Update Active Navigation Link
function updateActiveNavLink(targetId) {
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === targetId) {
            link.classList.add('active');
        }
    });
}

// Scroll Effects
function initScrollEffects() {
    const header = document.querySelector('header');
    const backToTop = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', function() {
        // Header background on scroll
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Back to top button
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
        
        // Update active section based on scroll position
        updateActiveSection();
    });
}

// Update Active Section Based on Scroll Position
function updateActiveSection() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = '#' + section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentSection) {
            link.classList.add('active');
        }
    });
}

// Back to Top Functionality
function initBackToTop() {
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTop.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTop);
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Form Handling
function initFormHandling() {
    const contactForm = document.querySelector('.contact-form form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = '<span class="loading"></span> Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                // Show success message
                showNotification('Thank you for your message! I will get back to you soon.', 'success');
                
                // Reset form
                this.reset();
                
                // Restore button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
}

// Show Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Animations on Scroll
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Special handling for timeline items
                if (entry.target.classList.contains('timeline-item')) {
                    const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 200;
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, delay);
                }
                
                // Special handling for form groups
                if (entry.target.classList.contains('form-group')) {
                    const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 100;
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, delay);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.timeline-item, .project-card, .education-card, .form-group').forEach(el => {
        observer.observe(el);
    });
}

// Project Modals
function initProjectModals() {
    // Create modal container
    const modalContainer = document.createElement('div');
    modalContainer.className = 'modal-container';
    modalContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        padding: 20px;
    `;
    document.body.appendChild(modalContainer);
    
    // Add click handlers to project buttons
    document.querySelectorAll('.project-links .btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const projectCard = this.closest('.project-card');
            const projectTitle = projectCard.querySelector('.project-title').textContent;
            showProjectModal(projectTitle, modalContainer);
        });
    });
    
    // Close modal when clicking outside
    modalContainer.addEventListener('click', function(e) {
        if (e.target === modalContainer) {
            closeModal(modalContainer);
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal(modalContainer);
        }
    });
}

// Show Project Modal
function showProjectModal(projectTitle, modalContainer) {
    const projectData = {
        'Calculator in C++': {
            description: 'A fully functional calculator application developed in C++ with support for basic arithmetic operations and advanced mathematical functions.',
            features: ['Basic arithmetic operations', 'Advanced mathematical functions', 'User-friendly interface', 'Error handling'],
            technologies: ['C++', 'Algorithms', 'Data Structures'],
            github: '#',
            demo: '#'
        },
        'Student Management System': {
            description: 'A comprehensive web-based system for managing student records, courses, and grades with different user roles and secure authentication.',
            features: ['Student record management', 'Course enrollment', 'Grade tracking', 'User authentication', 'Admin dashboard'],
            technologies: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'REST API'],
            github: '#',
            demo: '#'
        },
        'E-Commerce Website': {
            description: 'A basic version of an online store with product listings, shopping cart functionality, and user authentication system.',
            features: ['Product catalog', 'Shopping cart', 'User authentication', 'Order management', 'Payment integration'],
            technologies: ['HTML', 'CSS', 'JavaScript', 'Payment Gateway', 'Responsive Design'],
            github: '#',
            demo: '#'
        },
        'BIS Talb-e-ilam': {
            description: 'A comprehensive Android application for university students integrating academic schedules, assignments, job opportunities, and campus services.',
            features: ['Academic schedule management', 'Assignment tracking', 'Job/internship portal', 'Lost & found system', 'Career prediction'],
            technologies: ['Android Studio', 'Java', 'Firebase', 'XML', 'REST API'],
            github: '#',
            demo: '#'
        }
    };
    
    const project = projectData[projectTitle];
    if (!project) return;
    
    modalContainer.innerHTML = `
        <div class="modal-content" style="
            background: white;
            border-radius: 10px;
            padding: 30px;
            max-width: 600px;
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
        ">
            <button class="modal-close" style="
                position: absolute;
                top: 15px;
                right: 15px;
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: var(--secondary);
            ">&times;</button>
            
            <h2 style="color: var(--secondary); margin-bottom: 20px;">${projectTitle}</h2>
            
            <div style="margin-bottom: 20px;">
                <h3 style="color: var(--primary); margin-bottom: 10px;">Description</h3>
                <p>${project.description}</p>
            </div>
            
            <div style="margin-bottom: 20px;">
                <h3 style="color: var(--primary); margin-bottom: 10px;">Key Features</h3>
                <ul style="padding-left: 20px;">
                    ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            
            <div style="margin-bottom: 30px;">
                <h3 style="color: var(--primary); margin-bottom: 10px;">Technologies Used</h3>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
            </div>
            
            <div class="project-links">
                <a href="${project.github}" class="btn" target="_blank">
                    <i class="fab fa-github"></i> View Code
                </a>
                <a href="${project.demo}" class="btn btn-outline" target="_blank">
                    <i class="fas fa-external-link-alt"></i> Live Demo
                </a>
            </div>
        </div>
    `;
    
    modalContainer.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Add close button functionality
    modalContainer.querySelector('.modal-close').addEventListener('click', () => {
        closeModal(modalContainer);
    });
}

// Close Modal
function closeModal(modalContainer) {
    modalContainer.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Typing Effect for Hero Section
function initTypingEffect() {
    const heroTitle = document.querySelector('.hero h1');
    if (!heroTitle) return;
    
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Start typing effect when hero section is in view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                typeWriter();
                observer.unobserve(entry.target);
            }
        });
    });
    
    observer.observe(heroTitle);
}

// Initialize when page loads
window.addEventListener('load', function() {
    // Add loaded class for any post-load animations
    document.body.classList.add('loaded');
    
    // Initialize typing effect
    initTypingEffect();
});

// Export functions for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeApp,
        initMobileMenu,
        initSmoothScrolling,
        initScrollEffects,
        initFormHandling,
        initBackToTop,
        initAnimations,
        initProjectModals,
        showNotification
    };
}