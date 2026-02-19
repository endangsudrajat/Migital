document.addEventListener('DOMContentLoaded', () => {
    // Header interaction
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
            header.style.padding = '1.5rem 0';
        } else {
            header.style.backgroundColor = 'transparent';
            header.style.padding = '2.5rem 0';
        }
    });

    // Intersection Observer for professional reveal animations
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optional: stop observing once revealed
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    const revealElements = document.querySelectorAll('[data-reveal]');
    revealElements.forEach(el => revealObserver.observe(el));
});
