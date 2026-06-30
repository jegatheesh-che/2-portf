document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // --- Custom Cursor ---
    const cursor = document.querySelector('.custom-cursor');
    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: "power2.out"
            });
        });

        const hoverElements = document.querySelectorAll('a, .proj-img-wrap');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
        });
    }

    // --- Smooth Anchor Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Entry Animation ---
    const tl = gsap.timeline();

    tl.to(".split-text", {
        y: "0%",
        duration: 1.5,
        stagger: 0.1,
        ease: "power4.out",
        delay: 0.2
    })
    .fromTo(".hero-img-wrap", 
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2, ease: "power3.out" }, 
    "-=1")
    .fromTo(".fade-up", 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power2.out" },
    "-=1.5");

    // --- Advanced ScrollTriggers ---

    // 1. Hero Image Parallax
    gsap.to(".parallax-img", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero-editorial",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // 2. Horizontal Marquee Scroll
    // We duplicate the text to ensure it loops smoothly if needed, 
    // but for this effect, a simple x translation on scroll is very editorial.
    gsap.to(".marquee-text", {
        xPercent: -30,
        ease: "none",
        scrollTrigger: {
            trigger: ".marquee-container",
            start: "top bottom",
            end: "bottom top",
            scrub: 1 // smooth scrubbing
        }
    });

    // 3. Pinned Skills Section
    // The left side pins while the right side items stagger in and out.
    const skillsWrap = document.querySelector('.skills-pin-wrap');
    const skillItems = document.querySelectorAll('.skill-list-item');
    
    if (skillsWrap && skillItems.length > 0) {
        const pinTl = gsap.timeline({
            scrollTrigger: {
                trigger: skillsWrap,
                start: "top top",
                end: "+=200%", // Pin for twice the height
                pin: true,
                scrub: 1
            }
        });

        skillItems.forEach((item, index) => {
            // Fade in
            pinTl.to(item, { opacity: 1, y: -20, duration: 1 })
            // Fade out (unless it's the last item)
                 .to(item, { opacity: index === skillItems.length - 1 ? 1 : 0, y: -40, duration: 1 }, "+=0.5");
        });
    }

    // 4. Projects Image Parallax inside cards
    const projImages = document.querySelectorAll('.proj-img');
    projImages.forEach(img => {
        gsap.to(img, {
            yPercent: 20,
            ease: "none",
            scrollTrigger: {
                trigger: img.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });

    // 5. Fade Up reveals for sections
    const fadeUps = document.querySelectorAll('.fade-up');
    fadeUps.forEach(el => {
        gsap.fromTo(el, 
            { opacity: 0, y: 50 },
            { 
                opacity: 1, y: 0, duration: 1, ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%"
                }
            }
        );
    });

});
