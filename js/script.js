/**
 * DHANSOLTEKK PRIVATE LIMITED - Global Interactivity Engine
 * Written for multi-page responsive framework
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log("Javascript loaded successfully");
    
    // --- 1. MOBILE NAVIGATION LOGIC ---
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            // Toggle the visibility of the menu
            navLinks.classList.toggle('active');
            
            // Transform hamburger icon into an 'X' (if CSS supports it)
            mobileToggle.classList.toggle('open');
        });

        // Close mobile menu automatically when a link is clicked
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('open');
            });
        });
    }

    // --- 2. NAVBAR SCROLL EFFECT ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // --- 3. ENTERPRISE CONTACT FORM AGGREGATOR ---
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevents the page from refreshing reloading
            
            // Fetch inputs securely
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            // Form validation alert (Mock deployment behavior)
            alert(`Thank you, ${nameInput.value}! Your inquiry has been securely transmitted. A DHANSOLTEKK representative will email you at ${emailInput.value} shortly.`);
            
            // Reset the form input spaces
            contactForm.reset();
        });
    }

    // --- 4. SCROLL INTERSECTION OBSERVER (Fade-in Transitions) ---
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const elementObserverOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const elementObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Stops observing once animated
            }
        });
    }, elementObserverOptions);

    fadeElements.forEach(element => {
        elementObserver.observe(element);
    });
});