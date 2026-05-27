/**
 * AI Automation Landing Page - Main JavaScript
 * Modern ES6+ vanilla JavaScript without jQuery
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    Preloader.init();
    Header.init();
    MobileMenu.init();
    ScrollAnimations.init();
    CounterAnimation.init();
    Particles.init();
    PortfolioFilter.init();
    ContactForm.init();
    SmoothScroll.init();
});

/**
 * Preloader Module
 */
const Preloader = {
    init() {
        this.preloader = document.getElementById('preloader');
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.preloader.classList.add('hidden');
                setTimeout(() => {
                    this.preloader.style.display = 'none';
                }, 500);
            }, 800);
        });
    }
};

/**
 * Header Module
 */
const Header = {
    init() {
        this.header = document.getElementById('header');
        this.lastScroll = 0;
        this.initScrollHandler();
    },
    
    initScrollHandler() {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    },
    
    handleScroll() {
        const currentScroll = window.pageYOffset;
        
        // Add scrolled class when page is scrolled
        if (currentScroll > 50) {
            this.header.classList.add('scrolled');
        } else {
            this.header.classList.remove('scrolled');
        }
        
        this.lastScroll = currentScroll;
    }
};

/**
 * Mobile Menu Module
 */
const MobileMenu = {
    init() {
        this.menuBtn = document.getElementById('mobileMenuBtn');
        this.menu = document.getElementById('mobileMenu');
        this.overlay = document.getElementById('mobileMenuOverlay');
        this.menuLinks = document.querySelectorAll('.mobile-nav-link');
        this.isOpen = false;
        
        this.bindEvents();
    },
    
    bindEvents() {
        this.menuBtn.addEventListener('click', () => this.toggle());
        this.overlay.addEventListener('click', () => this.close());
        
        // Close menu on link click
        this.menuLinks.forEach(link => {
            link.addEventListener('click', () => this.close());
        });
        
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
        
        // Prevent body scroll when menu is open
        this.menu.addEventListener('touchmove', (e) => {
            e.stopPropagation();
        }, { passive: true });
    },
    
    toggle() {
        this.isOpen ? this.close() : this.open();
    },
    
    open() {
        this.isOpen = true;
        this.menuBtn.classList.add('active');
        this.menuBtn.setAttribute('aria-expanded', 'true');
        this.menu.classList.add('active');
        this.overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    },
    
    close() {
        this.isOpen = false;
        this.menuBtn.classList.remove('active');
        this.menuBtn.setAttribute('aria-expanded', 'false');
        this.menu.classList.remove('active');
        this.overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
};

/**
 * Scroll Animations Module (Intersection Observer)
 */
const ScrollAnimations = {
    init() {
        this.elements = document.querySelectorAll('.fade-in-up');
        
        if ('IntersectionObserver' in window) {
            this.initObserver();
        } else {
            // Fallback for older browsers
            this.elements.forEach(el => el.classList.add('visible'));
        }
    },
    
    initObserver() {
        const options = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.dataset.delay || 0;
                    
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, delay);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, options);
        
        this.elements.forEach(el => observer.observe(el));
    }
};

/**
 * Counter Animation Module
 */
const CounterAnimation = {
    init() {
        this.counters = document.querySelectorAll('.stat-number[data-count]');
        
        if ('IntersectionObserver' in window) {
            this.initObserver();
        }
    },
    
    initObserver() {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, options);
        
        this.counters.forEach(counter => observer.observe(counter));
    },
    
    animateCounter(element) {
        const target = parseInt(element.dataset.count, 10);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        
        updateCounter();
    }
};

/**
 * Particles Animation Module (Canvas)
 */
const Particles = {
    init() {
        this.canvas = document.getElementById('particlesCanvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: null, y: null, radius: 150 };
        
        this.resize();
        this.createParticles();
        this.bindEvents();
        this.animate();
    },
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },
    
    createParticles() {
        const particleCount = Math.min(Math.floor(window.innerWidth / 15), 100);
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    },
    
    bindEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.particles = [];
            this.createParticles();
        });
        
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.x;
            this.mouse.y = e.y;
        });
        
        window.addEventListener('mouseout', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });
    },
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((particle, index) => {
            // Update position
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Mouse interaction
            if (this.mouse.x !== null && this.mouse.y !== null) {
                const dx = this.mouse.x - particle.x;
                const dy = this.mouse.y - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.mouse.radius) {
                    const force = (this.mouse.radius - distance) / this.mouse.radius;
                    const angle = Math.atan2(dy, dx);
                    particle.x -= Math.cos(angle) * force * 2;
                    particle.y -= Math.sin(angle) * force * 2;
                }
            }
            
            // Boundary check
            if (particle.x < 0 || particle.x > this.canvas.width) {
                particle.speedX *= -1;
            }
            if (particle.y < 0 || particle.y > this.canvas.height) {
                particle.speedY *= -1;
            }
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(0, 212, 255, ${particle.opacity})`;
            this.ctx.fill();
            
            // Draw connections
            for (let j = index + 1; j < this.particles.length; j++) {
                const other = this.particles[j];
                const dx = particle.x - other.x;
                const dy = particle.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(0, 212, 255, ${0.1 * (1 - distance / 120)})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(other.x, other.y);
                    this.ctx.stroke();
                }
            }
        });
        
        requestAnimationFrame(() => this.animate());
    }
};

/**
 * Portfolio Filter Module
 */
const PortfolioFilter = {
    init() {
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.items = document.querySelectorAll('.portfolio-item');
        
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => this.filter(btn.dataset.filter));
        });
    },
    
    filter(category) {
        // Update active button
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === category);
        });
        
        // Filter items with animation
        this.items.forEach(item => {
            const itemCategory = item.dataset.category;
            
            if (category === 'all' || itemCategory === category) {
                item.classList.remove('hidden');
                item.style.animation = 'fadeInUp 0.6s ease forwards';
            } else {
                item.classList.add('hidden');
                item.style.animation = '';
            }
        });
    }
};

/**
 * Contact Form Module
 */
const ContactForm = {
    init() {
        this.form = document.getElementById('contactForm');
        if (!this.form) return;
        
        this.inputs = {
            name: document.getElementById('name'),
            phone: document.getElementById('phone'),
            email: document.getElementById('email'),
            projectType: document.getElementById('projectType'),
            message: document.getElementById('message'),
            privacy: this.form.querySelector('input[name="privacy"]')
        };
        
        this.submitBtn = document.getElementById('submitBtn');
        this.notification = document.getElementById('formNotification');
        
        this.initPhoneMask();
        this.bindEvents();
    },
    
    initPhoneMask() {
        const phoneInput = this.inputs.phone;
        if (!phoneInput) return;
        
        const mask = '+7 (___) ___-__-__';
        
        phoneInput.addEventListener('focus', () => {
            if (!phoneInput.value) {
                phoneInput.value = '+7 (';
            }
        });
        
        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.startsWith('7')) {
                value = value.slice(1);
            }
            
            if (value.length > 10) {
                value = value.slice(0, 10);
            }
            
            let formatted = '+7 (';
            
            if (value.length > 0) {
                formatted += value.slice(0, 3);
            }
            if (value.length >= 3) {
                formatted += ') ' + value.slice(3, 6);
            }
            if (value.length >= 6) {
                formatted += '-' + value.slice(6, 8);
            }
            if (value.length >= 8) {
                formatted += '-' + value.slice(8, 10);
            }
            
            e.target.value = formatted;
        });
        
        phoneInput.addEventListener('blur', () => {
            if (phoneInput.value === '+7 ()') {
                phoneInput.value = '';
            }
        });
    },
    
    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Real-time validation
        Object.entries(this.inputs).forEach(([field, input]) => {
            if (input && field !== 'privacy' && field !== 'projectType' && field !== 'message') {
                input.addEventListener('blur', () => this.validateField(field));
                input.addEventListener('input', () => {
                    if (input.classList.contains('error')) {
                        this.validateField(field);
                    }
                });
            }
        });
    },
    
    validateField(field) {
        const input = this.inputs[field];
        const errorEl = document.getElementById(`${field}Error`);
        let isValid = true;
        let errorMessage = '';
        
        switch (field) {
            case 'name':
                if (!input.value.trim()) {
                    isValid = false;
                    errorMessage = 'Введите ваше имя';
                } else if (input.value.trim().length < 2) {
                    isValid = false;
                    errorMessage = 'Имя должно быть не менее 2 символов';
                }
                break;
                
            case 'phone':
                const phoneDigits = input.value.replace(/\D/g, '');
                if (phoneDigits.length < 10) {
                    isValid = false;
                    errorMessage = 'Введите корректный номер телефона';
                }
                break;
                
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!input.value.trim()) {
                    isValid = false;
                    errorMessage = 'Введите ваш email';
                } else if (!emailRegex.test(input.value)) {
                    isValid = false;
                    errorMessage = 'Введите корректный email';
                }
                break;
        }
        
        if (!isValid) {
            input.classList.add('error');
            if (errorEl) errorEl.textContent = errorMessage;
        } else {
            input.classList.remove('error');
            if (errorEl) errorEl.textContent = '';
        }
        
        return isValid;
    },
    
    validateForm() {
        let isValid = true;
        
        ['name', 'phone', 'email'].forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });
        
        // Validate privacy checkbox
        if (!this.inputs.privacy.checked) {
            const privacyError = document.getElementById('privacyError');
            if (privacyError) {
                privacyError.textContent = 'Необходимо согласие с политикой конфиденциальности';
            }
            isValid = false;
        } else {
            const privacyError = document.getElementById('privacyError');
            if (privacyError) privacyError.textContent = '';
        }
        
        return isValid;
    },
    
    async handleSubmit(e) {
        e.preventDefault();
        
        if (!this.validateForm()) {
            return;
        }
        
        // Show loading state
        this.submitBtn.classList.add('loading');
        this.submitBtn.disabled = true;
        
        try {
            const formData = new FormData(this.form);
            
            // Send to Formspree
            const response = await fetch(this.form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                this.showSuccess();
                this.form.reset();
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            alert('Произошла ошибка при отправке формы. Пожалуйста, попробуйте позже или свяжитесь со мной напрямую.');
        } finally {
            this.submitBtn.classList.remove('loading');
            this.submitBtn.disabled = false;
        }
    },
    
    showSuccess() {
        this.notification.classList.add('show');
        
        setTimeout(() => {
            this.notification.classList.remove('show');
        }, 5000);
    }
};

/**
 * Smooth Scroll Module
 */
const SmoothScroll = {
    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                
                if (href === '#') return;
                
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    
                    const headerHeight = document.getElementById('header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (MobileMenu.isOpen) {
                        MobileMenu.close();
                    }
                }
            });
        });
    }
};

// Add fadeInUp animation to CSS via JS for portfolio filter
const style = document.createElement('style');
style.textContent = `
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
`;
document.head.appendChild(style);
