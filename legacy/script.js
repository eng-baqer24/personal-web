// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

document.querySelectorAll('.smooth-scroll').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        scrollToSection(targetId);
        
        // Close mobile menu if open
        const navMenu = document.getElementById('navMenu');
        if (navMenu && navMenu.classList.contains('open')) {
            navMenu.classList.remove('open');
            const menuBtnIcon = document.querySelector('#mobileMenuBtn i');
            if (menuBtnIcon) {
                menuBtnIcon.className = 'fa-solid fa-bars';
            }
        }
    });
});

// Theme Switcher (Dark/Light mode)
const themeToggle = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme');

if (themeToggle) {
    // Set initial theme
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        updateThemeIcon(currentTheme);
    } else {
        // Fallback to system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initialTheme = prefersDark ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', initialTheme);
        updateThemeIcon(initialTheme);
    }

    themeToggle.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme');
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (icon) {
        if (theme === 'dark') {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
    }
}

// Scroll Progress Indicator
window.addEventListener('scroll', () => {
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        scrollProgress.style.width = scrolled + "%";
    }
});

// Hamburger Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navMenu.classList.toggle('open');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
            if (navMenu.classList.contains('open')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            navMenu.classList.remove('open');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                icon.className = 'fa-solid fa-bars';
            }
        }
    });
}

// Typing Effect for Hero Section
const typedTextSpan = document.getElementById('typedText');
const textArray = ["Frontend Developer", "UI/UX Developer", "Problem Solver"];
const typingSpeed = 100;
const erasingSpeed = 60;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
    } else {
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingSpeed);
    } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingSpeed + 500);
    }
}

// Active Nav Link Tracking & Scroll Animations using Intersection Observer
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

const observerOptions = {
    threshold: 0.2,
    rootMargin: '-80px 0px 0px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const currentId = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentId}`) {
                    link.classList.add('active');
                }
            });
            
            // Trigger skill bars animation when reaching about section
            if (currentId === 'about') {
                animateProgressBars();
            }
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});

function animateProgressBars() {
    const progressFills = document.querySelectorAll('.progress-fill');
    progressFills.forEach(fill => {
        const pct = fill.getAttribute('data-pct');
        fill.style.width = pct;
    });
}

// Scroll Entrance Animations (Fade in / Slide up on viewport entry)
const animationObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            animationObserver.unobserve(entry.target);
        }
    });
}, animationObserverOptions);

document.querySelectorAll('.animate-slide-up, .animate-fade-in').forEach(el => {
    animationObserver.observe(el);
});

// Contact Form Handler with simulated loading state
function handleSubmit(event) {
    event.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const formResponse = document.getElementById('formResponse');
    const contactForm = document.getElementById('contactForm');
    
    if (submitBtn && formResponse && contactForm) {
        submitBtn.disabled = true;
        const spinner = submitBtn.querySelector('.spinner');
        const text = submitBtn.querySelector('span');
        
        if (spinner && text) {
            spinner.style.display = 'inline-block';
            text.textContent = 'Sending...';
        }
        
        // Simulated network request delay (1.5 seconds)
        setTimeout(() => {
            if (spinner && text) {
                spinner.style.display = 'none';
                text.textContent = 'Send Message';
            }
            submitBtn.disabled = false;
            
            // Show custom toast response
            formResponse.classList.remove('hidden');
            formResponse.style.display = 'block';
            
            // Clear input fields
            contactForm.reset();
            
            // Auto hide the alert card after 3.5 seconds
            setTimeout(() => {
                formResponse.style.display = 'none';
                formResponse.classList.add('hidden');
            }, 3500);
            
        }, 1500);
    }
}

// Start Typing animation and load listener
document.addEventListener("DOMContentLoaded", () => {
    if (typedTextSpan) {
        setTimeout(type, 1000);
    }
});
