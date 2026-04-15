document.addEventListener('DOMContentLoaded', () => {
    // === CAROUSEL LOGIC ===
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentSlide = 0;
    let slideInterval;

    function initCarousel() {
        if(slides.length === 0) return;
        
        // Reset all classes
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));

        // Add active class to current
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        initCarousel();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        initCarousel();
    }

    function startSlide() {
        slideInterval = setInterval(nextSlide, 6000);
    }
    
    function resetAutoSlide() {
        clearInterval(slideInterval);
        startSlide();
    }

    if(nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });
    }

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            currentSlide = parseInt(e.target.getAttribute('data-index'));
            initCarousel();
            resetAutoSlide();
        });
    });

    startSlide();


    // === SCROLL ROTATING CAR ===
    const rotatingCar = document.getElementById('rotating-car');
    const carContainer = document.getElementById('car-bg-container');
    const footer = document.querySelector('.footer');
    
    let isLanded = false;
    let lockedRotation = 0;
    
    window.addEventListener('scroll', () => {
        if(rotatingCar && carContainer && footer) {
            const footerTop = footer.offsetTop;
            const viewportBottom = window.scrollY + window.innerHeight;
            
            if (viewportBottom > footerTop) {
                // Footer is entering the viewport. Lock the car's vertical position.
                const overlap = viewportBottom - footerTop;
                carContainer.style.transform = `translate(-50%, calc(-50% - ${overlap}px))`;
                
                // If just arriving at the footer, calculate shortest path to perfectly straight (multiple of 360)
                if (!isLanded) {
                    isLanded = true;
                    // Add smooth ease for the parking self-correct maneuver
                    rotatingCar.style.transition = 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
                    const currentRot = window.scrollY * 0.05;
                    lockedRotation = Math.round(currentRot / 360) * 360; 
                }
                
                rotatingCar.style.transform = `rotate(${lockedRotation}deg)`;
            } else {
                // Normal scroll rotating behavior
                if (isLanded) {
                    isLanded = false;
                    // Restore tight scroll tracking transition
                    rotatingCar.style.transition = 'transform 0.1s linear';
                }
                
                carContainer.style.transform = `translate(-50%, -50%)`;
                const rotation = window.scrollY * 0.05; 
                rotatingCar.style.transform = `rotate(${rotation}deg)`;
            }
        }
    });


    // === INTERSECTION OBSVRER FOR FADE UPS ===
    const fadeElements = document.querySelectorAll('.fade-up');
    
    const obsvrOptions = {
        threshold: 0.2, // Trigger when 20% visible
        rootMargin: "0px"
    };

    const obsvr = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, obsvrOptions);

    fadeElements.forEach(el => obsvr.observe(el));


    // === NAVBAR SCROLL EFFECT ===
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if(window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

});
