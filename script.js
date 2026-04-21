// Trigger animations when elements enter the screen
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));

// Dynamically create floating elements for variety
function createFloatingElements() {
    const container = document.querySelector('.floating-container');
    const icons = ['❤️', '💖', '✨', '🌸', '🦋'];
    
    for (let i = 0; i < 15; i++) {
        let el = document.createElement('div');
        el.className = 'heart';
        el.innerHTML = icons[Math.floor(Math.random() * icons.length)];
        el.style.left = Math.random() * 100 + 'vw';
        el.style.animationDuration = (Math.random() * 5 + 5) + 's';
        el.style.delay = Math.random() * 5 + 's';
        container.appendChild(el);
    }
}

createFloatingElements();