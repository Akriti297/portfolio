/**
 * Portfolio Client-side Interactions & Animations
 */

document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileNav();
    initTypewriter();
    initScrollReveal();
    initProgressBars();
    initScrollSpy();
    initContactForm();
});

/**
 * Header Scrolled Style Transition
 */
function initHeaderScroll() {
    const header = document.querySelector('.main-header');
    if (!header) return;

    const toggleHeaderClass = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', toggleHeaderClass);
    toggleHeaderClass();
}

/**
 * Mobile Navigation Drawer Toggle
 */
function initMobileNav() {
    const toggleBtn = document.querySelector('.mobile-nav-toggle');
    const drawer = document.querySelector('.mobile-nav-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (!toggleBtn || !drawer) return;

    const toggleMenu = () => {
        const isOpen = drawer.classList.toggle('open');
        toggleBtn.classList.toggle('open');
        toggleBtn.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    toggleBtn.addEventListener('click', toggleMenu);

    // Close menu when links are clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (drawer.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // Close menu when clicking outside the drawer
    document.addEventListener('click', (e) => {
        if (drawer.classList.contains('open') && 
            !drawer.contains(e.target) && 
            !toggleBtn.contains(e.target)) {
            toggleMenu();
        }
    });
}

/**
 * Typewriter Effect for Hero Titles
 */
function initTypewriter() {
    const element = document.getElementById('typewriter-text');
    if (!element) return;

    const roles = [
        "Computer Science Student",
        "Aspiring AI & Data Science Engineer",
        "Problem Solver & Python Programmer"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const type = () => {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            element.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            element.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentRole.length) {
            // Full role typed. Wait before starting to delete.
            isDeleting = true;
            typingSpeed = 2000; // Pause at the end
        } else if (isDeleting && charIndex === 0) {
            // Role deleted. Move to the next role.
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    };

    // Start typewriter loop
    type();
}

/**
 * Timeline items scroll-reveal logic
 */
function initScrollReveal() {
    const revealItems = document.querySelectorAll('.reveal-on-scroll');
    
    if (revealItems.length === 0) return;

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealItems.forEach(item => {
        revealObserver.observe(item);
    });
}

/**
 * Progress Bar fill-on-scroll animation
 */
function initProgressBars() {
    const progressBars = document.querySelectorAll('.skill-progress-fill');
    
    if (progressBars.length === 0) return;

    const fillCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.style.getPropertyValue('--target-width') || '0%';
                bar.style.width = targetWidth;
                observer.unobserve(bar);
            }
        });
    };

    const progressObserver = new IntersectionObserver(fillCallback, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    });

    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
}

/**
 * Scroll Spy to highlight active section in Navbar
 */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (sections.length === 0) return;

    const spyCallback = () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + window.innerHeight / 3;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        const updateActiveLink = (links) => {
            links.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        };

        updateActiveLink(navLinks);
        updateActiveLink(mobileLinks);
    };

    window.addEventListener('scroll', spyCallback);
    spyCallback(); // Initial trigger
}

/**
 * Simple validation for Contact Form
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameVal = document.getElementById('form-name').value.trim();
        const emailVal = document.getElementById('form-email').value.trim();
        const messageVal = document.getElementById('form-message').value.trim();

        if (!nameVal || !emailVal || !messageVal) {
            alert('Please fill out all fields.');
            return;
        }

        // Mock success submission feedback
        const submitBtn = form.querySelector('.btn-form-submit');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)'; // Green success accent
        submitBtn.style.color = '#fff';
        submitBtn.disabled = true;

        alert(`Thank you, ${nameVal}! Your message has been sent successfully.`);
        form.reset();

        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = ''; // Revert to stylesheet
            submitBtn.style.color = '';
            submitBtn.disabled = false;
        }, 4000);
    });
}
