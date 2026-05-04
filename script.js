// Function to reveal sections as you scroll
const revealSections = () => {
    const sections = document.querySelectorAll('.section');
    const triggerBottom = window.innerHeight / 5 * 4;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < triggerBottom) {
            section.classList.add('visible');
        }
    });
};

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70, // Adjust for the fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Run reveals on scroll and initial load
window.addEventListener('scroll', revealSections);
document.addEventListener('DOMContentLoaded', () => {
    revealSections();
    console.log("Portfolio initialized.");
});