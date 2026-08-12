/* ==========================================================================
   MAIN JAVASCRIPT LOGIC - SHIVANAND MALKAPURI PORTFOLIO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- MOBILE MENU TOGGLE ---------- */
    const menuBtn = document.getElementById('menuBtn');
    const myNavMenu = document.getElementById('myNavMenu');

    if (menuBtn && myNavMenu) {
        menuBtn.addEventListener('click', () => {
            myNavMenu.classList.toggle('responsive');
            menuBtn.classList.toggle('uil-times');
            menuBtn.classList.toggle('uil-bars');
        });
    }

    // Close mobile menu when clicking a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (myNavMenu && myNavMenu.classList.contains('responsive')) {
                myNavMenu.classList.remove('responsive');
                if (menuBtn) {
                    menuBtn.classList.remove('uil-times');
                    menuBtn.classList.add('uil-bars');
                }
            }
        });
    });

    /* ---------- NAVIGATION ACTIVE LINK ON SCROLL ---------- */
    const sections = document.querySelectorAll('section[id]');

    function scrollActive() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav_menu_list a[href*=${sectionId}]`);

            if (correspondingLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    correspondingLink.classList.add('active-link');
                } else {
                    correspondingLink.classList.remove('active-link');
                }
            }
        });
    }

    window.addEventListener('scroll', scrollActive);

    /* ---------- TYPED.JS EFFECT ---------- */
    if (typeof Typed !== 'undefined' && document.querySelector('.typedText')) {
        new Typed('.typedText', {
            strings: ['Frontend Developer', 'Software Engineer', 'Full Stack Developer'],
            typeSpeed: 90,
            backSpeed: 50,
            backDelay: 2000,
            loop: true
        });
    }

    /* ---------- SCROLLREVEAL ANIMATIONS ---------- */
    if (typeof ScrollReveal !== 'undefined') {
        const sr = ScrollReveal({
            origin: 'top',
            distance: '60px',
            duration: 1200,
            reset: false
        });

        /* Hero Section */
        sr.reveal('.featured-text-card', {});
        sr.reveal('.hero-title', { delay: 100 });
        sr.reveal('.hero-typing', { delay: 200 });
        sr.reveal('.featured-text-info', { delay: 300 });
        sr.reveal('.featured-text-btn', { delay: 400 });
        sr.reveal('.social_icons', { delay: 500 });
        sr.reveal('.featured-image', { delay: 300, origin: 'right' });

        /* Section Headers */
        sr.reveal('.top-header', { interval: 100 });

        /* About & Skills */
        sr.reveal('.about-info', { origin: 'left', delay: 100 });
        sr.reveal('.skills-box', { interval: 100 });

        /* Internship Cards */
        sr.reveal('.internship-card', { interval: 150 });

        /* Projects Grid */
        sr.reveal('.project-card', { interval: 150 });

        /* Contact Section */
        sr.reveal('.contact-info-card', { origin: 'left', delay: 100 });
        sr.reveal('.contact-form-card', { origin: 'right', delay: 200 });
    }

    /* ---------- INTERNSHIP MODAL POPUPS ---------- */
    const modalButtons = document.querySelectorAll('.more-details-btn');
    const closeButtons = document.querySelectorAll('.close-btn');
    const modals = document.querySelectorAll('.modal');

    modalButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            const targetModal = document.getElementById(modalId);
            if (targetModal) {
                targetModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scroll
            }
        });
    });

    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto'; // Restore scroll
            }
        });
    });

    // Close modal when clicking outside modal content
    window.addEventListener('click', (e) => {
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });

    /* ---------- CONTACT FORM SUBMISSION HANDLER ---------- */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for reaching out! Shivanand will get back to you soon.');
            contactForm.reset();
        });
    }

});
