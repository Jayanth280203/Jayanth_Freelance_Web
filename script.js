// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Add some delay/smoothness to outline
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Hover effects for cursor
const hoverables = document.querySelectorAll('a, button, .service-card, .project-card, .contact-card');

hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '60px';
        cursorOutline.style.height = '60px';
        cursorOutline.style.borderColor = 'var(--secondary-color)';
        cursorOutline.style.backgroundColor = 'rgba(139, 92, 246, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '40px';
        cursorOutline.style.height = '40px';
        cursorOutline.style.borderColor = 'var(--primary-color)';
        cursorOutline.style.backgroundColor = 'transparent';
    });
});

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.service-card, .project-card, .about-container, .contact-card, .section-header');
hiddenElements.forEach(el => {
    el.classList.add('hidden'); // Add initial class via JS to ensure graceful degradation
    observer.observe(el);
});

// Add CSS for fade-in dynamically
const style = document.createElement('style');
style.innerHTML = `
    .hidden {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease;
    }
    .show {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links'); // Select here for scope

if (hamburger) {
    hamburger.addEventListener('click', () => {
        const isFlex = navLinks.style.display === 'flex';
        navLinks.style.display = isFlex ? 'none' : 'flex';
        // Only set these if opening
        if (!isFlex) {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.backgroundColor = 'rgba(5, 5, 5, 0.95)';
            navLinks.style.padding = '2rem';
            navLinks.style.textAlign = 'center';
            navLinks.style.zIndex = '1000'; // Ensure it's on top
        }
    });
}

// Ensure Nav resets on desktop resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.style.display = ''; // Clear inline style
        navLinks.style.flexDirection = '';
        navLinks.style.position = '';
        navLinks.style.width = '';
        navLinks.style.background = '';
    }
});

// ==========================================
// Smooth Gradient Wave Animation (Hero Section)
// ==========================================
const canvas = document.getElementById('hero-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let increment = 0;

    // Configuration for waves
    const waves = [
        { y: canvas.height / 2, length: 0.01, amplitude: 100, frequency: 0.01, color: "rgba(59, 130, 246, 0.4)" }, // Blue
        { y: canvas.height / 2, length: 0.02, amplitude: 80, frequency: 0.02, color: "rgba(139, 92, 246, 0.4)" }, // Violet
        { y: canvas.height / 2, length: 0.015, amplitude: 120, frequency: 0.015, color: "rgba(6, 182, 212, 0.4)" }   // Cyan
    ];

    function animate() {
        requestAnimationFrame(animate);

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        increment += 0.02;

        waves.forEach(wave => {
            ctx.beginPath();
            ctx.moveTo(0, canvas.height / 2); // Start middle-left

            for (let i = 0; i < canvas.width; i++) {
                // Sine wave formula: y = sin(x * length + increment) * amplitude
                let y = wave.y + Math.sin(i * wave.length + increment * (wave.frequency * 100)) * wave.amplitude * Math.sin(increment);
                ctx.lineTo(i, y);
            }

            ctx.strokeStyle = wave.color;
            ctx.lineWidth = 2;
            ctx.stroke();
        });
    }

    // Resize handling
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        // Recalculate center
        waves.forEach(wave => wave.y = canvas.height / 2);
    });

    animate();
}
