// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    initCursor();
    initAnimations();
    initHorizontalScroll();
});

function initCursor() {
    const cursor = document.querySelector('.cursor');
    const links = document.querySelectorAll('a, button, .project-card');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1,
            ease: "power2.out"
        });
    });

    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(cursor, {
                scale: 3,
                backgroundColor: 'var(--color-yellow)',
                duration: 0.3
            });
        });
        
        link.addEventListener('mouseleave', () => {
            gsap.to(cursor, {
                scale: 1,
                backgroundColor: 'var(--color-pink)',
                duration: 0.3
            });
        });
    });
}

function initAnimations() {
    // Hero Text Reveal
    const textRevealElements = document.querySelectorAll('.text-reveal span');
    
    gsap.from(textRevealElements, {
        y: 100,
        opacity: 0,
        rotation: 5,
        duration: 1,
        stagger: 0.1,
        ease: "power4.out",
        delay: 0.2
    });

    // Floating Shapes Animation
    gsap.to('.shape-1', {
        y: -50,
        rotation: 45,
        duration: 4,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
    });

    gsap.to('.shape-2', {
        x: 50,
        y: 30,
        rotation: -45,
        duration: 5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
    });
}

function initHorizontalScroll() {
    const container = document.querySelector('.horizontal-container');
    const sections = gsap.utils.toArray('.panel');

    // Horizontal Scroll Trigger
    gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
            trigger: ".horizontal-scroll-section",
            pin: true,
            scrub: 1,
            snap: 1 / (sections.length - 1),
            // base vertical scrolling on how wide the container is so it feels more natural.
            end: () => "+=" + container.offsetWidth
        }
    });
}
