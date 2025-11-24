document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling for Navigation and CTA Button

    // Function to handle smooth scroll
    const smoothScroll = (targetId) => {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            // Calculate the position to scroll to. Subtract header height for better visibility.
            const headerHeight = document.querySelector('.main-header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    };

    // Attach smooth scroll to navigation links
    document.querySelectorAll('.main-nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href').substring(1);
            smoothScroll(sectionId);
        });
    });

    // Attach smooth scroll to the main CTA button
    const exploreButton = document.getElementById('explore-button');
    exploreButton.addEventListener('click', () => {
        // Scroll to the first content section (introduction)
        smoothScroll('introduction');
    });


    // 2. Simple Scroll Animation (Optional but adds elegance)
    const sections = document.querySelectorAll('.content-section');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // Triggers when 10% of the section is visible
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add a class to fade in/slide up the section content
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Stop observing once it's visible
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.classList.add('hidden-section'); // Add initial hidden state in CSS
        sectionObserver.observe(section);
    });

    // NOTE: You will need to add a corresponding CSS rule for the animation:
    /*
    .hidden-section {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    .is-visible {
        opacity: 1;
        transform: translateY(0);
    }
    */
});