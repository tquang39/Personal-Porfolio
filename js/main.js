/**
 * Personal Portfolio - Luong Quang Tung
 * Engineered with GSAP (gsap.matchMedia, ScrollTrigger, quickTo)
 * High-craft interactions, smooth scroll tracking, and robust contact form optimization.
 */

(function () {
    'use strict';

    // ----------------------------------------------------
    // 1. Theme Toggle System (LocalStorage + System Sync)
    // ----------------------------------------------------
    const themeToggleBtn = document.querySelector('.theme-toggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;

    function applyTheme(theme) {
        const isLight = theme === 'light';
        document.documentElement.classList.toggle('light-mode', isLight);
        if (themeIcon) {
            themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        }
        localStorage.setItem('theme', theme);
        localStorage.setItem('portfolio-theme', theme);
    }

    const savedTheme = localStorage.getItem('theme') || localStorage.getItem('portfolio-theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(savedTheme || (systemPrefersLight ? 'light' : 'dark'));

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const nextTheme = document.documentElement.classList.contains('light-mode') ? 'dark' : 'light';
            applyTheme(nextTheme);

            if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                window.gsap.fromTo(
                    themeIcon,
                    { rotation: -90, scale: 0.75 },
                    { rotation: 0, scale: 1, duration: 0.35, ease: 'back.out(1.7)', overwrite: 'auto' }
                );
            }
        });
    }

    // ----------------------------------------------------
    // 2. Navigation Bar, Mobile Drawer & Smooth Scroll
    // ----------------------------------------------------
    const navbar = document.querySelector('.site-nav');
    const mobileMenu = document.getElementById('sidemenu');
    const openMenuBtn = document.querySelector('.open-icon');
    const closeMenuBtn = document.querySelector('.close-icon');
    const menuLinks = document.querySelectorAll('#sidemenu a');

    function updateNavOnScroll() {
        if (!navbar) return;
        navbar.classList.toggle('scrolled', window.scrollY > 24);
    }

    window.addEventListener('scroll', updateNavOnScroll, { passive: true });
    updateNavOnScroll();

    function openMobileMenu() {
        if (!mobileMenu) return;
        mobileMenu.classList.add('is-open');
    }

    function closeMobileMenu() {
        if (!mobileMenu) return;
        mobileMenu.classList.remove('is-open');
    }

    openMenuBtn?.addEventListener('click', openMobileMenu);
    closeMenuBtn?.addEventListener('click', closeMobileMenu);

    // Smooth scroll for anchor links with navbar offset
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                closeMobileMenu();

                const navHeight = navbar ? navbar.offsetHeight : 70;
                const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ----------------------------------------------------
    // 3. Workbench Tab Switcher (Skills, Experience, Education)
    // ----------------------------------------------------
    const tabLinks = document.querySelectorAll('.tab-links');
    const tabContents = document.querySelectorAll('.tab-contents');

    tabLinks.forEach((button) => {
        button.addEventListener('click', () => {
            const targetTab = button.dataset.tab;
            if (!targetTab) return;

            tabLinks.forEach((btn) => {
                btn.classList.remove('active-link');
                btn.setAttribute('aria-selected', 'false');
            });
            tabContents.forEach((content) => content.classList.remove('active-tab'));

            button.classList.add('active-link');
            button.setAttribute('aria-selected', 'true');

            const targetElement = document.getElementById(targetTab);
            if (targetElement) {
                targetElement.classList.add('active-tab');

                const rows = targetElement.querySelectorAll('.spec-row');
                if (window.gsap && rows.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    window.gsap.fromTo(
                        rows,
                        { y: 8, autoAlpha: 0.4 },
                        { y: 0, autoAlpha: 1, duration: 0.28, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
                    );
                }

                if (window.ScrollTrigger) {
                    window.ScrollTrigger.refresh();
                }
            }
        });
    });

    // ----------------------------------------------------
    // 4. Back To Top Control & CV Download Toast
    // ----------------------------------------------------
    const backToTopBtn = document.getElementById('backToTop');
    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const cvBtn = document.getElementById('cvDownloadBtn');
    cvBtn?.addEventListener('click', () => {
        showToast('CV download started.', 'success');
    });

    // ----------------------------------------------------
    // 5. Toast Notifications & Clipboard Copy Utility
    // ----------------------------------------------------
    const toast = document.getElementById('toast');
    let toastTimeout;

    function showToast(message, type = 'success') {
        if (!toast) return;
        clearTimeout(toastTimeout);
        toast.className = `toast toast-${type} show`;
        toast.textContent = message;
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 4500);
    }

    // ----------------------------------------------------
    // 5b. Interactive REST API Console (Developer Showcase)
    // ----------------------------------------------------
    const consoleTabs = document.querySelectorAll('.console-tab-btn');
    const consoleViews = {
        response: document.getElementById('consoleViewResponse'),
        sql: document.getElementById('consoleViewSql'),
        preview: document.getElementById('consoleViewPreview')
    };

    consoleTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const targetView = tab.getAttribute('data-console-tab');
            if (!targetView) return;

            consoleTabs.forEach((t) => t.classList.remove('is-active'));
            tab.classList.add('is-active');

            Object.keys(consoleViews).forEach((key) => {
                if (consoleViews[key]) {
                    consoleViews[key].classList.toggle('is-active', key === targetView);
                }
            });

            if (window.ScrollTrigger) {
                window.ScrollTrigger.refresh();
            }
        });
    });

    const runEndpointBtn = document.getElementById('runEndpointBtn');
    const jsonLatencySpan = document.getElementById('jsonLatency');
    let isQueryRunning = false;

    runEndpointBtn?.addEventListener('click', () => {
        if (isQueryRunning) return;
        isQueryRunning = true;

        const btnSpan = runEndpointBtn.querySelector('span');
        if (btnSpan) btnSpan.textContent = '...';

        setTimeout(() => {
            const randomLatency = Math.floor(Math.random() * 8) + 9;
            if (jsonLatencySpan) {
                jsonLatencySpan.textContent = `"${randomLatency}ms"`;
            }
            if (btnSpan) btnSpan.textContent = 'Send';
            isQueryRunning = false;

            showToast(`REST API 200 OK (${randomLatency}ms round-trip)`, 'success');
        }, 180);
    });

    document.querySelectorAll('.copy-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const textToCopy = btn.getAttribute('data-copy');
            if (!textToCopy) return;

            try {
                await navigator.clipboard.writeText(textToCopy);
                const span = btn.querySelector('span');
                const originalText = span ? span.textContent : 'Copy';
                if (span) span.textContent = 'Copied!';
                btn.classList.add('is-copied');
                showToast(`Copied ${textToCopy} to clipboard!`, 'success');

                setTimeout(() => {
                    if (span) span.textContent = originalText;
                    btn.classList.remove('is-copied');
                }, 2000);
            } catch (err) {
                console.error('Clipboard copy failed:', err);
                showToast('Unable to copy to clipboard.', 'error');
            }
        });
    });

    // ----------------------------------------------------
    // 6. Optimized Contact Form with Real-Time Validation
    // ----------------------------------------------------
    const scriptURL = 'https://script.google.com/macros/s/AKfycbzhyYf5xhpSUc0N7jxexPf83PXnyixGeGVJtzq5eXjNBJPqFgGr7i73MEMuNoh4LQXtSg/exec';
    const contactForm = document.forms['submit-to-google-sheet'];

    if (contactForm) {
        const nameInput = document.getElementById('formName');
        const emailInput = document.getElementById('formEmail');
        const msgInput = document.getElementById('formMessage');
        const submitBtn = document.getElementById('formSubmitBtn');
        const msgSpan = document.getElementById('msg');
        const charCounter = document.getElementById('charCounter');

        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const msgError = document.getElementById('msgError');

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        function validateName() {
            const val = nameInput.value.trim();
            const isValid = val.length >= 2;
            nameInput.classList.toggle('is-invalid', !isValid);
            nameInput.classList.toggle('is-valid', isValid);
            nameError?.classList.toggle('visible', !isValid);
            return isValid;
        }

        function validateEmail() {
            const val = emailInput.value.trim();
            const isValid = emailRegex.test(val);
            emailInput.classList.toggle('is-invalid', !isValid);
            emailInput.classList.toggle('is-valid', isValid);
            emailError?.classList.toggle('visible', !isValid);
            return isValid;
        }

        function validateMessage() {
            const val = msgInput.value.trim();
            const isValid = val.length >= 10;
            msgInput.classList.toggle('is-invalid', !isValid);
            msgInput.classList.toggle('is-valid', isValid);
            msgError?.classList.toggle('visible', !isValid);
            return isValid;
        }

        nameInput?.addEventListener('blur', validateName);
        emailInput?.addEventListener('blur', validateEmail);
        msgInput?.addEventListener('blur', validateMessage);

        msgInput?.addEventListener('input', () => {
            const count = msgInput.value.length;
            if (charCounter) {
                charCounter.textContent = `${count} / 500`;
            }
            if (msgError?.classList.contains('visible') && count >= 10) {
                validateMessage();
            }
        });

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isMsgValid = validateMessage();

            if (!isNameValid || !isEmailValid || !isMsgValid) {
                showToast('Please correct the highlighted fields before submitting.', 'error');
                return;
            }

            if (!submitBtn) return;
            const submitBtnSpan = submitBtn.querySelector('span');
            const originalText = submitBtnSpan ? submitBtnSpan.textContent : 'Submit';

            submitBtn.disabled = true;
            nameInput.disabled = true;
            emailInput.disabled = true;
            msgInput.disabled = true;
            if (submitBtnSpan) submitBtnSpan.textContent = 'Sending...';

            try {
                const response = await fetch(scriptURL, {
                    method: 'POST',
                    body: new FormData(contactForm)
                });

                if (response.ok) {
                    const successMessage = "Thanks for submitting your message. I'll get back to you soon.";
                    if (msgSpan) {
                        msgSpan.textContent = successMessage;
                        msgSpan.className = 'msg-success';
                    }
                    showToast(successMessage, 'success');
                    contactForm.reset();

                    nameInput.classList.remove('is-valid');
                    emailInput.classList.remove('is-valid');
                    msgInput.classList.remove('is-valid');
                    if (charCounter) charCounter.textContent = '0 / 500';

                    setTimeout(() => {
                        if (msgSpan) msgSpan.textContent = '';
                    }, 6000);
                } else {
                    throw new Error('Server returned error status');
                }
            } catch (error) {
                console.error('Submission failed:', error);
                const failMessage = 'Could not send automatically. Please email tungquang2573@gmail.com directly.';
                if (msgSpan) {
                    msgSpan.textContent = failMessage;
                    msgSpan.className = 'msg-error';
                }
                showToast(failMessage, 'error');
            } finally {
                submitBtn.disabled = false;
                nameInput.disabled = false;
                emailInput.disabled = false;
                msgInput.disabled = false;
                if (submitBtnSpan) submitBtnSpan.textContent = originalText;
            }
        });
    }

    // ----------------------------------------------------
    // 7. GSAP Core, ScrollTrigger & Scroll Animations
    // ----------------------------------------------------
    if (window.gsap) {
        if (window.ScrollTrigger) {
            window.gsap.registerPlugin(window.ScrollTrigger);
        }

        const mm = window.gsap.matchMedia();

        mm.add(
            {
                isDesktop: '(min-width: 961px)',
                isMobile: '(max-width: 960px)',
                reduceMotion: '(prefers-reduced-motion: reduce)'
            },
            (context) => {
                const { isDesktop, reduceMotion } = context.conditions;
                if (reduceMotion) return;

                // 1) Scroll Progress Indicator via scaleX (compositor-optimized)
                if (window.ScrollTrigger) {
                    window.gsap.to('#scrollProgress', {
                        scaleX: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: document.documentElement,
                            start: 'top top',
                            end: 'bottom bottom',
                            scrub: 0.15
                        }
                    });

                    // 2) Active Navigation Link on Scroll
                    const sections = ['#header', '#about', '#services', '#portfolio', '#contact'];
                    sections.forEach((id) => {
                        const sec = document.querySelector(id);
                        const navLink = document.querySelector(`#sidemenu a[href="${id}"]`);
                        if (sec && navLink) {
                            window.ScrollTrigger.create({
                                trigger: sec,
                                start: 'top 55%',
                                end: 'bottom 55%',
                                onToggle: (self) => {
                                    if (self.isActive) {
                                        document.querySelectorAll('#sidemenu a').forEach((l) => l.classList.remove('active-nav'));
                                        navLink.classList.add('active-nav');
                                    }
                                }
                            });
                        }
                    });

                    // 3) Smooth Section Header & Content Reveal
                    const animSections = document.querySelectorAll('section:not(#header)');
                    animSections.forEach((sec) => {
                        const title = sec.querySelector('.section-title');
                        const label = sec.querySelector('.section-label');
                        if (title) {
                            window.gsap.fromTo(
                                [label, title].filter(Boolean),
                                { y: 22, autoAlpha: 0.3 },
                                {
                                    y: 0,
                                    autoAlpha: 1,
                                    duration: 0.6,
                                    stagger: 0.08,
                                    ease: 'power2.out',
                                    scrollTrigger: {
                                        trigger: sec,
                                        start: 'top 85%',
                                        toggleActions: 'play none none none'
                                    },
                                    clearProps: 'transform'
                                }
                            );
                        }
                    });

                    // 4) Staggered Service Rows
                    const serviceRows = document.querySelectorAll('.service-row');
                    if (serviceRows.length) {
                        window.gsap.fromTo(
                            serviceRows,
                            { y: 18, autoAlpha: 0.4 },
                            {
                                y: 0,
                                autoAlpha: 1,
                                duration: 0.55,
                                stagger: 0.1,
                                ease: 'power2.out',
                                scrollTrigger: {
                                    trigger: '.services-matrix',
                                    start: 'top 85%',
                                    toggleActions: 'play none none none'
                                },
                                clearProps: 'transform'
                            }
                        );
                    }

                    // 5) Staggered Portfolio Items
                    const workItems = document.querySelectorAll('.work-item-featured, .work-item');
                    if (workItems.length) {
                        window.gsap.fromTo(
                            workItems,
                            { y: 24, autoAlpha: 0.4 },
                            {
                                y: 0,
                                autoAlpha: 1,
                                duration: 0.65,
                                stagger: 0.12,
                                ease: 'power2.out',
                                scrollTrigger: {
                                    trigger: '.work-showcase',
                                    start: 'top 82%',
                                    toggleActions: 'play none none none'
                                },
                                clearProps: 'transform'
                            }
                        );
                    }
                }

                // 6) Hero entrance
                const heroStage = document.querySelector('.hero-stage');
                if (heroStage) {
                    window.gsap.fromTo(
                        ['.hero-title', '.hero-meta', '.hero-copy', '.hero-actions', '.hero-ledger'],
                        { y: 16 },
                        {
                            y: 0,
                            duration: 0.65,
                            stagger: 0.07,
                            ease: 'power3.out',
                            clearProps: 'transform'
                        }
                    );
                }

                // 7) Desktop micro-parallax on portrait stage with quickTo
                const portraitStage = document.querySelector('.hero-portrait-stage');
                const portraitImg = document.querySelector('.hero-portrait-img');
                if (isDesktop && portraitStage && portraitImg) {
                    const xTo = window.gsap.quickTo(portraitImg, 'x', { duration: 0.45, ease: 'power3.out' });
                    const yTo = window.gsap.quickTo(portraitImg, 'y', { duration: 0.45, ease: 'power3.out' });

                    const onMove = (e) => {
                        const rect = portraitStage.getBoundingClientRect();
                        const relX = (e.clientX - rect.left) / rect.width - 0.5;
                        const relY = (e.clientY - rect.top) / rect.height - 0.5;
                        xTo(relX * 14);
                        yTo(relY * 10);
                    };

                    const onLeave = () => {
                        xTo(0);
                        yTo(0);
                    };

                    portraitStage.addEventListener('mousemove', onMove);
                    portraitStage.addEventListener('mouseleave', onLeave);

                    return () => {
                        portraitStage.removeEventListener('mousemove', onMove);
                        portraitStage.removeEventListener('mouseleave', onLeave);
                    };
                }
            }
        );

        window.addEventListener('load', () => {
            if (window.ScrollTrigger) {
                window.ScrollTrigger.refresh();
            }
        });
    }
})();
