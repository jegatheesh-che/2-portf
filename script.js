document.addEventListener('DOMContentLoaded', () => {
    // Bottom Navigation Logic
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
        });
    });

    // CTA Button logic (just for visual feedback)
    const ctaBtn = document.querySelector('.cta-btn');
    if(ctaBtn) {
        ctaBtn.addEventListener('click', function() {
            this.style.boxShadow = 'var(--shadow-inset)';
            setTimeout(() => {
                this.style.boxShadow = 'var(--shadow-small)';
            }, 200);
        });
    }
});
