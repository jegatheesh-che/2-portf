document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // --- Smooth Anchor Scrolling & Mobile Nav Highlighting ---
    const navItems = document.querySelectorAll('.nav-item, .desktop-nav a');
    
    navItems.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            // Update active state
            navItems.forEach(item => item.classList.remove('active'));
            // Highlight all matching hrefs (desktop + mobile)
            document.querySelectorAll(`a[href="${targetId}"]`).forEach(a => a.classList.add('active'));

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Continuous Background Orb Animation ---
    gsap.to(".orb-1", {
        x: "30vw",
        y: "20vh",
        duration: 20,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1
    });

    gsap.to(".orb-2", {
        x: "-40vw",
        y: "-30vh",
        duration: 25,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 2
    });

    gsap.to(".orb-3", {
        x: "20vw",
        y: "-40vh",
        scale: 1.5,
        duration: 18,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 5
    });

    // --- Entry & Scroll Animations ---
    
    // General Reveal (Fade and slide up)
    const reveals = document.querySelectorAll('.gs-reveal');
    reveals.forEach(el => {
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

    // Staggered Video Cards Reveal
    const videoCarousel = document.querySelector('.video-carousel');
    if (videoCarousel) {
        const cards = document.querySelectorAll('.gs-stagger');
        
        gsap.fromTo(cards,
            { opacity: 0, x: 50 },
            { 
                opacity: 1, x: 0, duration: 0.8, stagger: 0.2, ease: "power2.out",
                scrollTrigger: {
                    trigger: videoCarousel,
                    start: "top 80%"
                }
            }
        );
    }

});
