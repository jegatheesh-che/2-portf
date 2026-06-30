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
    }

    // --- Smooth Anchor Scrolling & Mobile Nav Highlighting ---
    const navItems = document.querySelectorAll('.nav-btn, .desktop-nav a');
    
    navItems.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            
            e.preventDefault();
            
            navItems.forEach(item => item.classList.remove('active'));
            document.querySelectorAll(`a[href="${targetId}"]`).forEach(a => a.classList.add('active'));

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Marquees (Velocity tied) ---
    // Make marquees move infinitely, but speed up when scrolling
    function initMarquee(selector, direction) {
        const text = document.querySelector(selector);
        if (!text) return;
        
        // Simple infinite scroll
        gsap.to(text, {
            xPercent: direction * -50,
            ease: "none",
            duration: 10,
            repeat: -1
        });
    }
    
    initMarquee('.m-text-1', 1); // Moves left
    initMarquee('.m-text-2', -1); // Moves right

    // --- Chaotic Pinned Gallery ("More Scroll to Explore") ---
    const galleryWrap = document.querySelector('.gallery-pin-wrap');
    if (galleryWrap) {
        
        // Initial setup for flying images (placed way off screen)
        gsap.set(".fly-1", { x: "-100vw", y: "-50vh", rotation: -45 });
        gsap.set(".fly-2", { x: "100vw", y: "50vh", rotation: 45 });
        gsap.set(".fly-3", { x: "-50vw", y: "100vh", rotation: -20 });
        gsap.set(".fly-4", { x: "50vw", y: "-100vh", rotation: 80 });

        // Create a timeline that pins the section for 400vh
        // and scrubs the images into view chaotically.
        const pinTl = gsap.timeline({
            scrollTrigger: {
                trigger: galleryWrap,
                start: "top top",
                end: "+=300%", // Requires a lot of scrolling
                pin: true,
                scrub: 1 // Smooth scrubbing
            }
        });

        // Images fly in
        pinTl.to(".fly-1", { x: "-20vw", y: "-10vh", rotation: -10, duration: 1 }, 0)
             .to(".fly-2", { x: "20vw", y: "10vh", rotation: 15, duration: 1 }, 0.2)
             .to(".fly-3", { x: "-25vw", y: "20vh", rotation: -5, duration: 1 }, 0.4)
             .to(".fly-4", { x: "25vw", y: "-20vh", rotation: 25, duration: 1 }, 0.6);
             
        // Center text pulses and scales
        pinTl.to(".gallery-center-text", { scale: 1.5, rotation: 5, duration: 2 }, 0);
    }

    // --- Stickers Reacting to Scroll Velocity ---
    const stickers = document.querySelectorAll('.sticker');
    if (stickers.length > 0) {
        ScrollTrigger.create({
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => {
                // Skew based on scroll velocity
                const velocity = Math.min(Math.max(self.getVelocity() / 50, -20), 20);
                gsap.to(stickers, {
                    skewY: velocity,
                    rotation: -10 + (velocity/2),
                    ease: "power3.out",
                    overwrite: "auto"
                });
            }
        });
    }

});
