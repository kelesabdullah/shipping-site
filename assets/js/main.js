/* VOYAGER CHARTERING - Main JS */

document.addEventListener('DOMContentLoaded', () => {
    // --- Page Loader ---
    const loader = document.querySelector('.loader-wrapper');
    if (loader) {
        const fadeOutLoader = () => {
            setTimeout(() => {
                loader.classList.add('hidden');
            }, 500);
        };

        if (document.readyState === 'complete') {
            fadeOutLoader();
        } else {
            window.addEventListener('load', fadeOutLoader);
            setTimeout(fadeOutLoader, 3000); // Failsafe
        }
    }

    // --- Hamburger Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            hamburger.classList.toggle('toggle');
        });
    }

    // --- Sticky Navbar with Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "var(--shadow-md)";
            navbar.style.padding = "0.7rem 5%"; // Shrink effect
        } else {
            navbar.style.boxShadow = "var(--shadow-sm)";
            navbar.style.padding = "1rem 5%";
        }
    });

    // --- Scroll Animations ---
    const observerOptions = {
        threshold: 0.2,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    // --- Hero Slider ---
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        const slideInterval = 5000; // 5 seconds

        function nextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }

        // Initialize first slide
        slides[0].classList.add('active');
        setInterval(nextSlide, slideInterval);
    }
});
