/* ===== THE OTHER SIDE — script.js ===== */

/* ===== TOUR DATES DATA ===== */
/* Edit this array to update tour dates. Status options: on-sale, limited, sold-out, coming-soon */
const tourDates = [
    {
        date: '2026-04-18',
        city: 'Austin, TX',
        venue: 'The Paramount Theatre',
        status: 'coming-soon',
        url: '#'
    },
    {
        date: '2026-05-09',
        city: 'Nashville, TN',
        venue: 'The Basement East',
        status: 'coming-soon',
        url: '#'
    },
    {
        date: '2026-06-06',
        city: 'Orlando, FL',
        venue: 'Orlando Fringe Festival',
        status: 'coming-soon',
        url: '#'
    },
    {
        date: '2026-07-11',
        city: 'Chicago, IL',
        venue: 'The Den Theatre',
        status: 'coming-soon',
        url: '#'
    },
    {
        date: '2026-08-15',
        city: 'New York, NY',
        venue: 'The McKittrick Hotel',
        status: 'coming-soon',
        url: '#'
    },
    {
        date: '2026-09-19',
        city: 'Los Angeles, CA',
        venue: 'The Magic Castle',
        status: 'coming-soon',
        url: '#'
    }
];

/* ===== PARTICLE SYSTEM ===== */
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.count = 40;
        this.resize();
        this.init();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        this.particles = [];
        for (let i = 0; i < this.count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 0.5,
                speedY: -(Math.random() * 0.3 + 0.1),
                speedX: (Math.random() - 0.5) * 0.2,
                opacity: Math.random() * 0.5 + 0.1
            });
        }
    }

    update() {
        this.particles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;

            if (p.y < -10) {
                p.y = this.canvas.height + 10;
                p.x = Math.random() * this.canvas.width;
            }
            if (p.x < -10) p.x = this.canvas.width + 10;
            if (p.x > this.canvas.width + 10) p.x = -10;
        });
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.particles.forEach(p => {
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(139, 92, 246, ${p.opacity})`;
            this.ctx.fill();
        });
    }

    animate() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.animate());
    }
}

/* ===== DOM READY ===== */
document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----- Particles ----- */
    const particleCanvas = document.getElementById('particle-canvas');
    if (particleCanvas && !prefersReducedMotion) {
        const ps = new ParticleSystem(particleCanvas);
        ps.animate();
    }

    /* ----- Render Tour Dates ----- */
    renderTourDates();

    /* ----- Navigation ----- */
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    let lastScrollY = 0;

    function updateNav() {
        const y = window.scrollY;
        if (y > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScrollY = y;
    }

    window.addEventListener('scroll', () => {
        requestAnimationFrame(updateNav);
        updateScrollFab();
        updateActiveLink();
    });

    // Mobile menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            const isOpen = mobileOverlay.classList.contains('active');
            mobileOverlay.classList.toggle('active');
            navToggle.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', !isOpen);
            mobileOverlay.setAttribute('aria-hidden', isOpen);
            document.body.style.overflow = isOpen ? '' : 'hidden';
        });
    }

    function closeMobileMenu() {
        mobileOverlay.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        mobileOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // Smooth scroll for all nav links
    [...navLinks, ...mobileLinks].forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            closeMobileMenu();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                const offset = 80;
                const y = target.getBoundingClientRect().top + window.scrollY - offset;
                if (typeof gsap !== 'undefined') {
                    gsap.to(window, { duration: 0.8, scrollTo: { y: y, autoKill: false }, ease: 'power2.inOut' });
                } else {
                    window.scrollTo({ top: y, behavior: 'smooth' });
                }
            }
        });
    });

    // Back to top buttons
    document.querySelectorAll('#back-to-top, #scroll-top-fab').forEach(btn => {
        btn.addEventListener('click', () => {
            if (typeof gsap !== 'undefined') {
                gsap.to(window, { duration: 0.8, scrollTo: 0, ease: 'power2.inOut' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    // Active nav link tracking
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 120;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.id;

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }

    // Scroll-to-top FAB visibility
    const scrollFab = document.getElementById('scroll-top-fab');
    function updateScrollFab() {
        if (!scrollFab) return;
        scrollFab.classList.toggle('visible', window.scrollY > 400);
    }

    /* ----- Newsletter Form ----- */
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = newsletterForm.querySelector('button[type="submit"]');
            const email = newsletterForm.querySelector('input[type="email"]');
            const originalText = btn.textContent;

            btn.disabled = true;
            btn.textContent = 'Sending...';

            try {
                const formData = new FormData(newsletterForm);
                const response = await fetch(newsletterForm.action, {
                    method: 'POST',
                    body: formData
                });

                if (response.ok) {
                    btn.textContent = 'Subscribed!';
                    email.value = '';
                    setTimeout(() => { btn.textContent = originalText; btn.disabled = false; }, 3000);
                } else {
                    throw new Error('Failed');
                }
            } catch {
                btn.textContent = 'Error — Try Again';
                setTimeout(() => { btn.textContent = originalText; btn.disabled = false; }, 3000);
            }
        });
    }

    /* ----- GSAP ANIMATIONS ----- */
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
        gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

        // Hero entrance timeline
        const heroTL = gsap.timeline({ delay: 0.3 });
        heroTL
            .to('.navbar', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' })
            .to('.hero-pretitle', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3')
            .to('.hero-title', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.3')
            .to('.hero-tagline', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3')
            .to('.hero-ctas', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.2')
            .to('.scroll-indicator', { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.2');

        // Hero parallax on scroll
        gsap.to('.hero-content', {
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            },
            y: -100,
            opacity: 0
        });

        // Experience bg parallax
        gsap.to('.experience-bg-img', {
            scrollTrigger: {
                trigger: '.experience',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            },
            y: '20%'
        });

        // Reveal-up elements
        gsap.utils.toArray('.reveal-up').forEach(el => {
            gsap.to(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    once: true
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out'
            });
        });

        // Reveal-left elements
        gsap.utils.toArray('.reveal-left').forEach(el => {
            gsap.to(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    once: true
                },
                x: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out'
            });
        });

        // Reveal-right elements
        gsap.utils.toArray('.reveal-right').forEach(el => {
            gsap.to(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    once: true
                },
                x: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out'
            });
        });

        // Tour cards stagger
        ScrollTrigger.create({
            trigger: '.tour-grid',
            start: 'top 85%',
            once: true,
            onEnter: () => {
                gsap.to('.tour-card', {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.15,
                    ease: 'power2.out'
                });
            }
        });

        // Award laurels scale in
        ScrollTrigger.create({
            trigger: '.awards-grid',
            start: 'top 85%',
            once: true,
            onEnter: () => {
                gsap.fromTo('.laurel-anim', {
                    scale: 0,
                    opacity: 0
                }, {
                    scale: 1,
                    opacity: 1,
                    duration: 0.7,
                    stagger: 0.2,
                    ease: 'back.out(1.7)'
                });
            }
        });

        // Press quotes stagger
        ScrollTrigger.create({
            trigger: '.press-quotes',
            start: 'top 85%',
            once: true,
            onEnter: () => {
                gsap.to('.press-quote', {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.2,
                    ease: 'power2.out'
                });
            }
        });

    } else if (prefersReducedMotion) {
        // Instantly show everything
        document.querySelectorAll('.hero-pretitle, .hero-title, .hero-tagline, .hero-ctas, .scroll-indicator, .reveal-up, .reveal-left, .reveal-right, .tour-card, .laurel-anim, .press-quote').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    }

    // Keyboard: close mobile menu on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileOverlay.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // Initialize
    updateNav();
    updateScrollFab();
    updateActiveLink();
});

/* ===== RENDER TOUR DATES ===== */
function renderTourDates() {
    const grid = document.getElementById('tour-grid');
    if (!grid) return;

    const statusLabels = {
        'on-sale': 'On Sale',
        'limited': 'Limited',
        'sold-out': 'Sold Out',
        'coming-soon': 'Coming Soon'
    };

    const ctaLabels = {
        'on-sale': 'Buy Tickets',
        'limited': 'Buy Tickets',
        'sold-out': 'Sold Out',
        'coming-soon': 'Notify Me'
    };

    grid.innerHTML = tourDates.map(show => {
        const d = new Date(show.date + 'T00:00:00');
        const month = d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
        const day = d.getDate();
        const year = d.getFullYear();

        return `
            <div class="tour-card" style="opacity: 0; transform: translateY(40px);">
                <div class="tour-date">
                    <span class="tour-day">${day}</span>
                    ${month} ${year}
                </div>
                <div class="tour-venue">
                    <span class="tour-city">${show.city}</span>
                    <span class="tour-venue-name">${show.venue}</span>
                </div>
                <span class="tour-badge" data-status="${show.status}">${statusLabels[show.status]}</span>
                <a href="${show.url}" class="tour-cta" data-status="${show.status}"${show.status === 'sold-out' ? ' aria-disabled="true"' : ''}>${ctaLabels[show.status]}</a>
            </div>
        `;
    }).join('');

    // If no GSAP or reduced motion, show cards immediately
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof gsap === 'undefined' || prefersReducedMotion) {
        grid.querySelectorAll('.tour-card').forEach(card => {
            card.style.opacity = '1';
            card.style.transform = 'none';
        });
    }
}