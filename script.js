document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================
       Custom Cursor Implementation
       ========================================== */
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');

    // Check if device supports hover (ignores mobile devices primarily)
    if (window.matchMedia('(pointer: fine)').matches) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Dot follows exactly
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Outline follows with slight delay
            // Use Web Animations API or requestAnimationFrame for smoother effect, 
            // but simple CSS transition (in CSS file) + translation works well
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Hover effects on clickable elements
        const clickables = document.querySelectorAll('a, button, input, select, textarea');

        clickables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursorOutline.style.backgroundColor = 'rgba(212, 175, 55, 0.2)';
            });

            el.addEventListener('mouseleave', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.backgroundColor = 'rgba(212, 175, 55, 0.05)';
            });
        });
    } else {
        // Hide custom cursor on non-pointer devices
        cursorDot.style.display = 'none';
        cursorOutline.style.display = 'none';
    }

    /* ==========================================
       Sticky Header & Navigation
       ========================================== */
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ==========================================
       Scroll Animations (Intersection Observer)
       ========================================== */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Stop observing once appeared
            }
        });
    }, observerOptions);

    // Elements to animate
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .slide-in-left, .slide-in-right, .scale-in');

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    /* ==========================================
       Background Music Toggle
       ========================================== */
    const audioToggle = document.getElementById('audio-toggle');
    const bgMusic = document.getElementById('bg-music');
    let isPlaying = false;

    // Set volume lower for subtle ambience
    bgMusic.volume = 0.3;

    audioToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            audioToggle.innerHTML = '<i class="fas fa-play"></i>';
            audioToggle.classList.remove('playing');
        } else {
            // Unmute and play (browsers require user interaction to play audio)
            bgMusic.play().then(() => {
                audioToggle.innerHTML = '<i class="fas fa-pause"></i>';
                audioToggle.classList.add('playing');
            }).catch(error => {
                console.error("Audio playback failed:", error);
                alert("Please interact with the page first to play audio.");
            });
        }
        isPlaying = !isPlaying;
    });

    /* ==========================================
       Form Submission Simulation
       ========================================== */
    const customForm = document.getElementById('custom-order-form');

    if (customForm) {
        customForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = customForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            // Show loading state
            btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending Formulation...';
            btn.disabled = true;

            // Simulate network request
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Inquiry Sent Successfully';
                btn.style.backgroundColor = '#25D366'; // Success green color
                btn.style.borderColor = '#25D366';

                customForm.reset();

                // Reset button after 3 seconds
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.borderColor = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    /* ==========================================
       Active Link Highlighting on Scroll
       ========================================== */
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100; // Offset for sticky header
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                current = sectionId;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});
