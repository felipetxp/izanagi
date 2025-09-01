// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li');

hamburger.addEventListener('click', () => {
    // Toggle menu
    navLinks.classList.toggle('active');
    
    // Animate links
    links.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });
    
    // Hamburger animation
    hamburger.classList.toggle('toggle');
});

// Close mobile menu when clicking on a link
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('toggle');
        links.forEach(link => {
            link.style.animation = '';
        });
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Radar Dots Effect
const radarDots = document.querySelector('.radar-dots');
const cameraFeed = document.querySelector('.camera-feed');

function createRadarDot() {
    if (!radarDots) return;
    
    const dot = document.createElement('div');
    dot.className = 'radar-dot';
    
    // Random position within camera feed
    const maxX = cameraFeed.offsetWidth - 10;
    const maxY = cameraFeed.offsetHeight - 10;
    const posX = Math.floor(Math.random() * maxX);
    const posY = Math.floor(Math.random() * maxY);
    
    // Random size between 3px and 8px
    const size = 3 + Math.random() * 5;
    
    // Random opacity and animation duration
    const opacity = 0.6 + Math.random() * 0.4;
    const duration = 1 + Math.random() * 3;
    
    // Apply styles
    dot.style.left = `${posX}px`;
    dot.style.top = `${posY}px`;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.opacity = '0';
    
    // Add to DOM
    radarDots.appendChild(dot);
    
    // Animate in
    setTimeout(() => {
        dot.classList.add('active');
        dot.style.animationDuration = `${duration}s`;
    }, 10);
    
    // Remove dot after animation
    setTimeout(() => {
        dot.classList.remove('active');
        dot.classList.add('fading');
        
        // Remove from DOM after fade out
        setTimeout(() => {
            if (radarDots.contains(dot)) {
                radarDots.removeChild(dot);
            }
        }, 1000);
    }, 1000 + Math.random() * 2000);
}

// Create dots at random intervals
function startRadarEffect() {
    if (!radarDots) return;
    
    // Initial dots
    for (let i = 0; i < 5; i++) {
        setTimeout(createRadarDot, i * 500);
    }
    
    // Continue creating dots at random intervals
    setInterval(() => {
        if (Math.random() > 0.7) { // 30% chance to create a dot each interval
            createRadarDot();
        }
    }, 800);
}

// Start radar effect when the page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startRadarEffect);
} else {
    startRadarEffect();
}

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, observer);

// Observe sections
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    observer.observe(section);
});

// Add animation to CTA button
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        alert('Thanks for clicking! This is just a demo button.');
    });
}

// Add animation for page load
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('loaded');
});
