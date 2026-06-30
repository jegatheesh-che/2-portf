document.addEventListener('DOMContentLoaded', () => {
    const shutterBtn = document.getElementById('shutterBtn');
    const flash = document.getElementById('flash');
    
    // Add shutter sound effect
    // We use Web Audio API to synthesize a "click" since we don't have an asset file
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    function playShutterSound() {
        if(audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        
        // Mechanical click sound
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.type = 'square';
        osc.frequency.setValueAtTime(150, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
    }

    shutterBtn.addEventListener('click', () => {
        // Trigger sound
        playShutterSound();
        
        // Trigger flash
        flash.classList.add('active');
        
        // Remove flash quickly to create a strobe effect
        setTimeout(() => {
            flash.classList.remove('active');
        }, 50);
        
        // Add a slight shake to the camera
        const camera = document.querySelector('.camera-body');
        camera.style.transform = 'translateY(2px)';
        setTimeout(() => {
            camera.style.transform = 'none';
        }, 100);
    });
});
