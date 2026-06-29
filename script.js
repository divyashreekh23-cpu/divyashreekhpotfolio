document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. LIGHT/DARK THEME TOGGLE
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check system preference first
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    const savedTheme = localStorage.getItem('portfolio-theme');

    // Initial theme setting
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        const defaultTheme = prefersDark.matches ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', defaultTheme);
    }

    // Toggle event listener
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
    });


    // ==========================================
    // 2. MOBILE MENU TOGGLE
    // ==========================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMobileMenu = () => {
        const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
        mobileToggle.setAttribute('aria-expanded', !isOpen);
        mobileToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
        document.body.classList.toggle('menu-open'); // Prevent body scrolling when open
    };

    mobileToggle.addEventListener('click', toggleMobileMenu);

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });


    // ==========================================
    // 3. CURSOR GLOW EFFECT (Desktop)
    // ==========================================
    const cursorGlow = document.getElementById('cursor-glow');
    
    if (cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            // Use requestAnimationFrame for high performance
            window.requestAnimationFrame(() => {
                cursorGlow.style.left = `${e.clientX}px`;
                cursorGlow.style.top = `${e.clientY}px`;
            });
        });
    }


    // ==========================================
    // 4. HEADER BACKGROUND CHANGE ON SCROLL
    // ==========================================
    const header = document.querySelector('.header');
    
    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll(); // Run once on load


    // ==========================================
    // 5. INTERSECTION OBSERVER FOR SCROLL REVEALS
    // ==========================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const skillsSection = document.getElementById('skills');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // If it is the skills section, trigger skill bar filling
                if (entry.target === skillsSection) {
                    skillsSection.classList.add('active');
                }
                
                // Stop observing once animated in
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Also explicitly observe skills section if not already in revealElements
    if (skillsSection) {
        revealObserver.observe(skillsSection);
    }


    // ==========================================
    // 6. DYNAMIC ACTIVE MENU LINK STATE
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    const handleActiveLinkOnScroll = () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120; // Offset matching the header height
            const sectionId = section.getAttribute('id');
            const currentNavLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);
            
            if (currentNavLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    currentNavLink.classList.add('active');
                }
            }
        });
    };

    window.addEventListener('scroll', handleActiveLinkOnScroll);


    // ==========================================
    // 7. FORM VALIDATION & INTERACTION
    // ==========================================
    const contactForm = document.getElementById('portfolio-contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formToast = document.getElementById('form-toast');

    if (contactForm) {
        const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
        
        // Hide error messages as user types
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                const group = input.closest('.form-group');
                if (group.classList.contains('has-error')) {
                    group.classList.remove('has-error');
                }
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isFormValid = true;

            // Simple validation check
            inputs.forEach(input => {
                const group = input.closest('.form-group');
                const errorSpan = group.querySelector('.error-msg');
                
                if (input.type === 'email') {
                    // Quick email regex
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value.trim())) {
                        group.classList.add('has-error');
                        isFormValid = false;
                    }
                } else {
                    if (input.value.trim() === '') {
                        group.classList.add('has-error');
                        isFormValid = false;
                    }
                }
            });

            if (isFormValid) {
                // Show loading state
                const originalBtnText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-circle-notch fa-spin"></i>';

                // Simulate API call
                setTimeout(() => {
                    // Reset Form
                    contactForm.reset();
                    
                    // Reset Button
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;

                    // Trigger toast feedback
                    formToast.className = 'form-toast success';
                    formToast.querySelector('.toast-message').textContent = 'Thank you! Your message has been sent successfully.';
                    
                    // Hide toast after 5 seconds
                    setTimeout(() => {
                        formToast.className = 'form-toast';
                    }, 5000);

                }, 1500);
            } else {
                // Trigger error toast feedback
                formToast.className = 'form-toast error';
                formToast.querySelector('.toast-message').textContent = 'Please correct the errors in the form before submitting.';
                
                setTimeout(() => {
                    formToast.className = 'form-toast';
                }, 5000);
            }
        });
    }
});
