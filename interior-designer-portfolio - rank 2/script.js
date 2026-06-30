document.addEventListener('DOMContentLoaded', () => {
    // Clock for iOS Header
    const timeDisplay = document.querySelector('.time');
    function updateClock() {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        
        hours = hours % 12 || 12; // 12-hour format
        minutes = minutes < 10 ? '0' + minutes : minutes;
        
        timeDisplay.textContent = `${hours}:${minutes}`;
    }
    updateClock();
    setInterval(updateClock, 60000); // Update every minute

    // Smooth Parallax Effect
    const parallaxLayers = document.querySelectorAll('.parallax-layer');
    const header = document.querySelector('.ios-header');
    
    // Tab Navigation Logic
    const tabs = document.querySelectorAll('.tab-item');
    const sections = document.querySelectorAll('section[id]');
    
    let scrollY = window.scrollY;
    let ticking = false;

    function updateScrollEffects() {
        // Parallax
        parallaxLayers.forEach(layer => {
            const speed = parseFloat(layer.getAttribute('data-speed'));
            const container = layer.closest('.parallax-container');
            if(!container) return;
            const rect = container.getBoundingClientRect();
            
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const offset = window.innerHeight - rect.top;
                const yPos = offset * speed;
                layer.style.transform = `translate3d(0, ${yPos}px, 0)`;
            }
        });

        // Header Scrolled State
        if (header) {
            if (scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
        
        // Update active tab based on scroll position
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Add offset for fixed header and padding
            if (scrollY >= (sectionTop - 200)) {
                currentSection = section.getAttribute('id');
            }
        });
        
        tabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('href') === `#${currentSection}`) {
                tab.classList.add('active');
            }
        });

        // Special case: if scrolled near the top, highlight home
        if (scrollY < 200) {
            tabs.forEach(t => t.classList.remove('active'));
            document.querySelector('.tab-item[href="#home"]').classList.add('active');
        }

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
        if (!ticking) {
            window.requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    }, { passive: true });

    // Smooth Scrolling for Nav Links
    tabs.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Offset for iOS header
                const topPos = targetElement.offsetTop - 50;
                window.scrollTo({
                    top: topPos,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Dynamic Island Notification Logic
    const dynamicIsland = document.querySelector('.dynamic-island');
    const notifMessage = document.getElementById('notif-message');
    const notifIcon = document.querySelector('.notification-icon');
    let islandTimeout;

    function showNotification(message, iconClass = 'fa-solid fa-bell') {
        if (!dynamicIsland) return;
        
        // Reset state
        clearTimeout(islandTimeout);
        dynamicIsland.classList.remove('island-expanded');
        
        setTimeout(() => {
            notifMessage.textContent = message;
            notifIcon.className = `${iconClass} notification-icon`;
            dynamicIsland.classList.add('island-expanded');
            
            // Auto close after 3 seconds
            islandTimeout = setTimeout(() => {
                dynamicIsland.classList.remove('island-expanded');
            }, 3000);
        }, 100);
    }

    // Trigger notification on "Book Consultation" click
    const bookBtn = document.querySelector('.ios-btn.primary');
    if(bookBtn) {
        bookBtn.addEventListener('click', () => {
            showNotification('Consultation Requested!', 'fa-solid fa-calendar-check');
        });
    }

    // Trigger notification when Portfolio is reached
    let portfolioNotified = false;

    // Intersection Observer for Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
                // Trigger notification if it's the portfolio section header
                if(entry.target.classList.contains('section-header') && entry.target.closest('#portfolio') && !portfolioNotified) {
                    portfolioNotified = true;
                    setTimeout(() => showNotification('Viewing New Projects', 'fa-solid fa-image'), 500);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-up').forEach(element => {
        observer.observe(element);
    });

    // Prevent dragging images
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('dragstart', (e) => e.preventDefault());
    });

    // Initial update
    updateScrollEffects();
});
