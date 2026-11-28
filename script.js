
// SELECT ELEMENTS TO ANIMATE
const revealElements = document.querySelectorAll(
    ".hero-content, .hero-visual, .about-heading, .about-content, .expertise-heading, .expertise-card, .projects-heading, .project-card, .founder-content, .founder-visual, .contact-content, .contact-note"
);

// ADD REVEAL CLASS
revealElements.forEach((element) => {
    element.classList.add("reveal");
});

// WATCH ELEMENTS AS THEY ENTER THE SCREEN
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

// START OBSERVING
revealElements.forEach((element) => {
    observer.observe(element);
});
