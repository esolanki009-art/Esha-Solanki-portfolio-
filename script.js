// 1. Initialize Animations
AOS.init({
    duration: 1000,
    once: true
});

// 2. Typewriter Effect Logic
const textElement = document.getElementById('typewriter');
const phrases = ["Web Developer", "UI/UX Designer", "JavaScript Coder"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        textElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        textElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 150;

    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000; // End par rukne ke liye
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

// Start Typing when page loads
document.addEventListener('DOMContentLoaded', () => {
    type();
});
const themeIcon = document.getElementById('theme-icon');

themeIcon.onclick = function() {
    document.body.classList.toggle('light-theme');
    
    if(document.body.classList.contains('light-theme')) {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    }
}
const icons = document.querySelectorAll('.social-icon');

icons.forEach(icon => {
    icon.addEventListener('click', () => {
        console.log("Redirecting to social media...");
    });
});
const socialLinks = document.querySelectorAll('.social-icon');

socialLinks.forEach(link => {
    link.addEventListener('mousedown', function(e) {
        this.style.transform = "scale(0.9)"; // Click karne par thoda dab jayega
    });

    link.addEventListener('mouseup', function(e) {
        this.style.transform = "rotateY(360deg) translateY(-10px) scale(1.1)";
    });
});