document.addEventListener('DOMContentLoaded', () => {
    // 1. Header Scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.setAttribute('data-scrolled', 'true');
        } else {
            header.removeAttribute('data-scrolled');
        }
    });

    // 2. Hamburger Drawer
    const hamburger = document.querySelector('.hamburger');
    const drawer = document.querySelector('.drawer');
    const drawerOverlay = document.querySelector('.drawer-overlay');
    const drawerClose = document.querySelector('.drawer-close');

    const toggleDrawer = () => {
        if (drawer && drawerOverlay) {
            drawer.classList.toggle('open');
            drawerOverlay.classList.toggle('open');
            document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
        }
    };

    if (hamburger) hamburger.addEventListener('click', toggleDrawer);
    if (drawerClose) drawerClose.addEventListener('click', toggleDrawer);
    if (drawerOverlay) drawerOverlay.addEventListener('click', toggleDrawer);

    // 3. Theme Toggle
    const themeToggles = document.querySelectorAll('.theme-toggle');
    const currentTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    const setTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Update Icons
        themeToggles.forEach(toggle => {
            const icon = toggle.querySelector('i');
            if (icon) {
                if (theme === 'dark') {
                    icon.classList.remove('ph-moon');
                    icon.classList.add('ph-sun');
                } else {
                    icon.classList.remove('ph-sun');
                    icon.classList.add('ph-moon');
                }
            }
        });
    };

    setTheme(currentTheme);

    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            setTheme(newTheme);
        });
    });

    // 4. RTL Toggle
    const rtlToggles = document.querySelectorAll('.rtl-toggle');
    let isRtl = localStorage.getItem('rtl') === 'true';

    const setRtl = (rtl) => {
        document.documentElement.setAttribute('dir', rtl ? 'rtl' : 'ltr');
        localStorage.setItem('rtl', rtl);
    };

    setRtl(isRtl);

    rtlToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            isRtl = !isRtl;
            setRtl(isRtl);
        });
    });

    // 5. Case Study Accordion/Modal Logic
    const workCards = document.querySelectorAll('.work-card');
    workCards.forEach(card => {
        const trigger = card.querySelector('.work-card-trigger');
        const detail = card.querySelector('.work-card-detail');
        if (trigger && detail) {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const isOpen = card.classList.contains('active');
                
                // Close others
                workCards.forEach(c => {
                    if (c !== card) {
                        c.classList.remove('active');
                        const d = c.querySelector('.work-card-detail');
                        if (d) {
                            d.style.maxHeight = "0px";
                            d.style.opacity = 0;
                            d.style.marginTop = 0;
                        }
                    }
                });
                
                if (!isOpen) {
                    card.classList.add('active');
                    detail.style.maxHeight = detail.scrollHeight + "px";
                    detail.style.opacity = 1;
                    detail.style.marginTop = "16px";
                } else {
                    card.classList.remove('active');
                    detail.style.maxHeight = "0px";
                    detail.style.opacity = 0;
                    detail.style.marginTop = 0;
                }
            });
        }
    });

    // 6. Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');

            const validateField = (field, condition) => {
                const error = field.nextElementSibling;
                if (!condition) {
                    field.classList.add('error');
                    if (error && error.classList.contains('error-message')) error.style.display = 'block';
                    isValid = false;
                } else {
                    field.classList.remove('error');
                    if (error && error.classList.contains('error-message')) error.style.display = 'none';
                }
            };

            validateField(name, name.value.trim() !== '');
            validateField(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value));
            validateField(message, message.value.trim() !== '');

            if (isValid) {
                const successMsg = document.getElementById('formSuccess');
                if (successMsg) successMsg.style.display = 'block';
                contactForm.reset();
            }
        });
    }

    // 7. Process FAQ Accordion
    const faqs = document.querySelectorAll('.faq-item');
    faqs.forEach(faq => {
        const question = faq.querySelector('.faq-question');
        const answer = faq.querySelector('.faq-answer');
        if (question && answer) {
            question.addEventListener('click', () => {
                const isOpen = faq.classList.contains('active');
                
                faqs.forEach(f => {
                    f.classList.remove('active');
                    f.querySelector('.faq-answer').style.maxHeight = null;
                });

                if (!isOpen) {
                    faq.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            });
        }
    });

    // 8. Count-up Animation for Stats
    const stats = document.querySelectorAll('.stat-number');
    const animateCount = (el) => {
        const target = +el.getAttribute('data-target');
        const suffix = el.dataset.suffix ?? '';
        const duration = 1500;
        const startTime = performance.now();

        const updateCount = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            const easeProgress = progress * (2 - progress);
            const currentVal = Math.floor(easeProgress * target);

            el.textContent = currentVal + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                el.textContent = target + suffix;
            }
        };

        requestAnimationFrame(updateCount);
    };

    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => animateCount(entry.target), 300);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    stats.forEach(stat => countObserver.observe(stat));

    // 9. Scroll Reveal
    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (revealEls.length) {
        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealEls.forEach(el => revealObserver.observe(el));
    }

    // 10. Back to Top Button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.classList.add('back-to-top');
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    backToTopBtn.innerHTML = '<i class="ph ph-arrow-up"></i>';
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
