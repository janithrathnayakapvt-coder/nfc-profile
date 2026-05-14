/**
 * LUXURY NFC DIGITAL BUSINESS CARD
 * Premium Interactive JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const loadingScreen = document.getElementById('loadingScreen');
    const mainContainer = document.getElementById('mainContainer');
    const profileCard = document.getElementById('profileCard');
    const qrToggle = document.getElementById('qrToggle');
    const qrContainer = document.getElementById('qrContainer');
    const bioToggle = document.getElementById('bioToggle');
    const bioContent = document.getElementById('bioContent');
    const saveContactBtn = document.getElementById('saveContactBtn');
    const nfcOverlay = document.getElementById('nfcOverlay');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const particlesContainer = document.getElementById('particles');

    // ============================
    // LOADING SCREEN
    // ============================
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            mainContainer.classList.add('loaded');
        }, 2200);
    });

    // ============================
    // PARTICLE SYSTEM
    // ============================
    function createParticles() {
        const particleCount = 25;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.width = (Math.random() * 3 + 1) + 'px';
            particle.style.height = particle.style.width;
            particlesContainer.appendChild(particle);
        }
    }
    createParticles();

    // ============================
    // QR CODE TOGGLE
    // ============================
    qrToggle.addEventListener('click', () => {
        qrContainer.classList.toggle('active');
        const isActive = qrContainer.classList.contains('active');
        qrToggle.querySelector('span').textContent = isActive ? 'Hide QR Code' : 'Show QR Code';
        qrToggle.querySelector('i').className = isActive ? 'fa-solid fa-xmark' : 'fa-solid fa-qrcode';
    });

    // ============================
    // BIO TOGGLE
    // ============================
    bioToggle.addEventListener('click', () => {
        bioToggle.classList.toggle('active');
        bioContent.classList.toggle('active');
    });

    // ============================
    // SAVE CONTACT (vCard)
    // ============================
    saveContactBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Get profile data
        const name = document.getElementById('profileName').textContent;
        const role = document.getElementById('profileRole').textContent;
        const email = document.getElementById('emailValue').textContent;
        const phone = document.getElementById('phoneValue').textContent;
        
        // Generate vCard
        const vCard = [
            'BEGIN:VCARD',
            'VERSION:3.0',
            `FN:${name}`,
            `TITLE:${role}`,
            `EMAIL:${email}`,
            `TEL:${phone}`,
            'END:VCARD'
        ].join('\n');

        // Create download
        const blob = new Blob([vCard], { type: 'text/vcard' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${name.replace(/\s+/g, '_')}_contact.vcf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showToast('Contact saved to your device!');
    });

    // ============================
    // TOAST NOTIFICATION
    // ============================
    function showToast(message) {
        toastMessage.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // ============================
    // NFC TAP ANIMATION
    // ============================
    function showNFCAnimation() {
        nfcOverlay.classList.add('active');
        setTimeout(() => {
            nfcOverlay.classList.remove('active');
        }, 3000);
    }

    // Show NFC animation on first visit (optional)
    const hasSeenNFC = sessionStorage.getItem('hasSeenNFC');
    if (!hasSeenNFC) {
        setTimeout(showNFCAnimation, 3500);
        sessionStorage.setItem('hasSeenNFC', 'true');
    }

    // Double-tap to show NFC animation
    let lastTap = 0;
    document.addEventListener('touchend', (e) => {
        const currentTime = new Date().getTime();
        if (currentTime - lastTap < 300) {
            showNFCAnimation();
        }
        lastTap = currentTime;
    });

    // ============================
    // 3D TILT EFFECT (Desktop)
    // ============================
    if (window.matchMedia('(hover: hover)').matches) {
        profileCard.addEventListener('mousemove', (e) => {
            const rect = profileCard.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 30;
            const rotateY = (centerX - x) / 30;

            profileCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        profileCard.addEventListener('mouseleave', () => {
            profileCard.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            profileCard.style.transition = 'transform 0.5s ease';
        });

        profileCard.addEventListener('mouseenter', () => {
            profileCard.style.transition = 'transform 0.1s ease';
        });
    }

    // ============================
    // SMOOTH SCROLL FOR ANCHORS
    // ============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ============================
    // PARALLAX SCROLL EFFECT
    // ============================
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const waves = document.querySelectorAll('.bg-wave');
                waves.forEach((wave, index) => {
                    const speed = 0.2 + (index * 0.1);
                    wave.style.transform = `translateY(${scrolled * speed}px)`;
                });
                ticking = false;
            });
            ticking = true;
        }
    });

    // ============================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ============================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections
    document.querySelectorAll('.contact-section, .bio-section, .social-section, .footer').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // ============================
    // SERVICE WORKER (PWA)
    // ============================
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(err => {
            console.log('Service Worker registration failed:', err);
        });
    }

    // ============================
    // KEYBOARD SHORTCUTS
    // ============================
    document.addEventListener('keydown', (e) => {
        // Press 'S' to save contact
        if (e.key === 's' || e.key === 'S') {
            if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
                saveContactBtn.click();
            }
        }
        // Press 'Q' to toggle QR
        if (e.key === 'q' || e.key === 'Q') {
            qrToggle.click();
        }
        // Press 'N' for NFC animation
        if (e.key === 'n' || e.key === 'N') {
            showNFCAnimation();
        }
    });

    // ============================
    // COPY TO CLIPBOARD FOR CONTACT INFO
    // ============================
    document.querySelectorAll('.contact-value').forEach(element => {
        element.style.cursor = 'pointer';
        element.addEventListener('click', () => {
            navigator.clipboard.writeText(element.textContent).then(() => {
                showToast(`${element.textContent} copied!`);
            });
        });
    });

    // ============================
    // CONSOLE EASTER EGG
    // ============================
    console.log('%c🔮 Luxury NFC Digital Business Card', 'color: #38BDF8; font-size: 20px; font-weight: bold;');
    console.log('%cBuilt with premium glassmorphism design', 'color: #94A3B8; font-size: 12px;');
    console.log('%cShortcuts: S = Save Contact | Q = Toggle QR | N = NFC Animation', 'color: #64748B; font-size: 11px;');
});



