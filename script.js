document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll reveal
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Once revealed, no need to observe anymore for a smoother performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Target all elements with .reveal class
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // Optional: Subtle parallax effect for header background circle
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('header');
        if (header) {
            header.style.backgroundPositionY = -(scrolled * 0.1) + 'px';
        }
    });
});
