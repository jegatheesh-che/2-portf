document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // --- Smooth Anchor Scrolling & Mobile Nav Highlighting ---
    const navItems = document.querySelectorAll('.nav-item, .desktop-nav a');
    
    navItems.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Ignore if it's the cart/profile links without hash
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            
            e.preventDefault();
            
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

    // --- "Squish" Interaction ---
    // Make elements bounce when hovered/clicked like soft clay
    const squishBtns = document.querySelectorAll('.squish-btn, .fab-cart');
    
    squishBtns.forEach(btn => {
        btn.addEventListener('mousedown', () => {
            gsap.to(btn, { scale: 0.9, duration: 0.1, ease: "power1.inOut" });
        });
        btn.addEventListener('mouseup', () => {
            gsap.to(btn, { scale: 1, duration: 0.5, ease: "elastic.out(1.5, 0.4)" });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { scale: 1, duration: 0.3, ease: "power2.out" });
        });
    });

    // --- Bouncy Entry & Scroll Animations ---
    
    // General Reveal (Bouncy scale up)
    const bouncyEnters = document.querySelectorAll('.bouncy-enter');
    bouncyEnters.forEach(el => {
        gsap.fromTo(el,
            { opacity: 0, scale: 0.8, y: 30 },
            {
                opacity: 1, scale: 1, y: 0, duration: 1.2, ease: "elastic.out(1, 0.6)",
                scrollTrigger: {
                    trigger: el,
                    start: "top 90%"
                }
            }
        );
    });

    // Staggered Cards Reveal
    const carousels = document.querySelectorAll('.toys-carousel, .category-grid');
    carousels.forEach(carousel => {
        const cards = carousel.querySelectorAll('.bouncy-stagger');
        if (cards.length > 0) {
            gsap.fromTo(cards,
                { opacity: 0, scale: 0.5, y: 50 },
                { 
                    opacity: 1, scale: 1, y: 0, duration: 1, stagger: 0.15, ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: carousel,
                        start: "top 85%"
                    }
                }
            );
        }
    });

    // Subtle idle animation for toy emojis
    const emojis = document.querySelectorAll('.toy-img-wrap');
    emojis.forEach((emoji, i) => {
        gsap.to(emoji, {
            y: -10,
            duration: 1.5 + (i * 0.2), // slightly offset durations
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1
        });
    });

});
