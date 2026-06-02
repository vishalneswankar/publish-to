/* ============================================================
   scroll-animations.js  —  GSAP ScrollTrigger + Motion One
   Portfolio: Vishal Neswankar
   ============================================================ */

(function () {
  'use strict';

  /* ── Wait for GSAP + ScrollTrigger to be available ── */
  function waitForLibs(cb) {
    let tries = 0;
    const id = setInterval(() => {
      if (window.gsap && window.ScrollTrigger && window.Motion) {
        clearInterval(id);
        cb();
      } else if (++tries > 100) {
        clearInterval(id);
        console.warn('[scroll-animations] GSAP or Motion not found after timeout');
      }
    }, 50);
  }

  waitForLibs(initAnimations);

  /* ════════════════════════════════════════════════════════
     INIT — runs after both libs confirm loaded
  ════════════════════════════════════════════════════════ */
  function initAnimations() {
    const { gsap } = window;
    const { ScrollTrigger } = window;

    // Motion One — CDN exposes everything as properties of window.Motion
    const M       = window.Motion || {};
    const animate = M.animate   || null;
    const scroll  = M.scroll    || null;
    const inView  = M.inView    || null;

    gsap.registerPlugin(ScrollTrigger);

    /* Reduce motion preference */
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    /* ── Shared eases ── */
    const EASE_OUT  = 'power3.out';
    const EASE_BACK = 'back.out(1.4)';

    /* ── Utility: add data-gsap-done to avoid double-animation ── */
    function gs(selector) {
      return [...document.querySelectorAll(selector)].filter(el => !el.dataset.gsapDone);
    }
    function mark(el) { el.dataset.gsapDone = '1'; }

    /* ────────────────────────────────────────────────────
       1.  HERO  — staggered text lines entrance
    ──────────────────────────────────────────────────── */
    (function heroAnim() {
      const eyebrow   = document.querySelector('.hero-eyebrow');
      const nameSpans = document.querySelectorAll('.hero-name span');
      const role      = document.querySelector('.hero-role');
      const stats     = document.querySelectorAll('.stat');
      const scrollHint = document.querySelector('.hero-scroll');

      // Hero is already CSS-animated on load; enhance with GSAP char split on name
      if (document.fonts) {
        document.fonts.ready.then(() => {
          nameSpans.forEach((span, i) => {
            const text = span.textContent;
            span.innerHTML = text.split('').map(ch =>
              `<span class="gsap-char" style="display:inline-block">${ch === ' ' ? '&nbsp;' : ch}</span>`
            ).join('');
            gsap.from(span.querySelectorAll('.gsap-char'), {
              y: 120,
              opacity: 0,
              rotationX: -90,
              stagger: 0.04,
              duration: 1.1,
              ease: EASE_BACK,
              delay: 0.6 + i * 0.25,
            });
          });
        });
      }

      // Pulse glow on stats when hovered — GSAP hover
      stats.forEach(stat => {
        const num = stat.querySelector('.stat-num');
        if (!num) return;
        stat.addEventListener('mouseenter', () => {
          gsap.to(num, { scale: 1.18, color: '#00d4ff', duration: 0.3, ease: EASE_BACK });
        });
        stat.addEventListener('mouseleave', () => {
          gsap.to(num, { scale: 1, color: '#ff4d00', duration: 0.4, ease: EASE_OUT });
        });
      });
    })();

    /* ────────────────────────────────────────────────────
       2.  ABOUT  — heading word reveal + text slide-in
    ──────────────────────────────────────────────────── */
    (function aboutAnim() {
      const section  = document.getElementById('about');
      if (!section) return;

      const heading  = section.querySelector('.about-heading');
      const texts    = section.querySelectorAll('.about-text');
      const tags     = section.querySelectorAll('.skill-tag');
      const label    = section.querySelector('.section-label');

      if (label) {
        gsap.from(label, {
          scrollTrigger: { trigger: label, start: 'top 88%' },
          x: -60, opacity: 0, duration: 0.9, ease: EASE_OUT,
        });
      }

      if (heading) {
        // Word-by-word reveal
        // Trim to remove leading/trailing whitespace that creates blank spans
        const raw   = heading.innerHTML.trim();
        const words = raw.replace(/\s+/g, ' ')       // collapse multiple spaces
                         .replace(/<br\s*\/?>/gi, ' §BR§ ') // mark br safely
                         .split(' ')
                         .filter(w => w !== '');      // remove empty tokens

        heading.innerHTML = words.map(w => {
          if (w === '§BR§') return '<br>';
          if (w.startsWith('<')) return w;   // <em>...</em> passthrough
          return `<span class="gsap-word" style="display:inline-block;overflow:hidden"><span class="gsap-inner" style="display:inline-block">${w}</span></span>`;
        }).join(' ');

        gsap.from([...heading.querySelectorAll('.gsap-inner')], {
          scrollTrigger: { trigger: heading, start: 'top 82%' },
          y: '110%',
          opacity: 0,
          stagger: 0.07,
          duration: 0.9,
          ease: EASE_BACK,
        });
      }

      texts.forEach((p, i) => {
        gsap.from(p, {
          scrollTrigger: { trigger: p, start: 'top 88%' },
          y: 40, opacity: 0,
          duration: 0.9, delay: i * 0.12, ease: EASE_OUT,
        });
      });

      // Tags cascade with Motion One inView
      if (tags.length && animate) {
        tags.forEach((tag, i) => {
          gsap.set(tag, { opacity: 0, y: 24, scale: 0.88 });
        });
        inView('.skills-grid', () => {
          tags.forEach((tag, i) => {
            animate(tag, { opacity: 1, y: 0, scale: 1 }, {
              duration: 0.45,
              delay: i * 0.055,
              easing: [0.34, 1.56, 0.64, 1],
            });
          });
        }, { margin: '-10% 0px -10% 0px' });
      }
    })();

    /* ────────────────────────────────────────────────────
       3.  EXPERIENCE TIMELINE  — slide from left
          (GSAP takes over from the CSS transition)
    ──────────────────────────────────────────────────── */
    (function expAnim() {
      const items = document.querySelectorAll('.exp-item');
      items.forEach((item, i) => {
        // Reset CSS defaults so GSAP controls it
        gsap.set(item, { x: 80, opacity: 0 });

        ScrollTrigger.create({
          trigger: item,
          start: 'top 85%',
          onEnter: () => {
            gsap.to(item, {
              x: 0, opacity: 1,
              duration: 0.9,
              delay: i * 0.08,
              ease: EASE_BACK,
              onComplete: () => item.classList.add('visible'),
            });
          },
        });

        // Company name letter-by-letter glitch on hover
        const company = item.querySelector('.exp-company');
        if (company) {
          company.addEventListener('mouseenter', () => {
            gsap.from(company, {
              skewX: 5, scaleX: 1.03, color: '#00d4ff',
              duration: 0.22, ease: 'power1.out',
              onComplete: () => {
                gsap.to(company, { skewX: 0, scaleX: 1, color: '', duration: 0.18 });
              },
            });
          });
        }
      });
    })();

    /* ────────────────────────────────────────────────────
       4.  CROP PARALLAX BANDS  — giant text scrub
    ──────────────────────────────────────────────────── */
    (function cropAnim() {
      [
        { scene: '#crop1', text: '#crop1-text' },
        { scene: '#crop2', text: '#crop2-text' },
      ].forEach(({ scene, text }) => {
        const sceneEl = document.querySelector(scene);
        const textEl  = document.querySelector(text);
        if (!sceneEl || !textEl) return;

        // Letter-spacing expansion on scroll
        gsap.fromTo(textEl, { letterSpacing: '0.02em', opacity: 0.6 }, {
          letterSpacing: '0.18em',
          opacity: 1,
          scrollTrigger: {
            trigger: sceneEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      });
    })();

    /* ────────────────────────────────────────────────────
       5.  PROJECTS — card entrance + subtle horizontal pin
    ──────────────────────────────────────────────────── */
    (function projectsAnim() {
      const cards = document.querySelectorAll('.proj-card');
      cards.forEach((card) => {
        // Start hidden
        gsap.set(card, { opacity: 0, y: 70, rotationX: 12 });

        ScrollTrigger.create({
          trigger: card,
          start: 'top 80%',
          onEnter: () => {
            gsap.to(card, {
              opacity: 1, y: 0, rotationX: 0,
              duration: 1.1, ease: EASE_BACK,
            });
          },
        });
      });

      // Proj tags — pop in with Motion One spring
      if (animate) {
        document.querySelectorAll('.proj-tag').forEach(tag => {
          gsap.set(tag, { opacity: 0, scale: 0.6 });
          ScrollTrigger.create({
            trigger: tag, start: 'top 85%',
            onEnter: () => {
              animate(tag, { opacity: 1, scale: 1 }, {
                duration: 0.5, easing: [0.34, 1.56, 0.64, 1],
              });
            },
          });
        });

        // Tech span chips cascade
        document.querySelectorAll('.proj-tech').forEach(techWrap => {
          const chips = techWrap.querySelectorAll('span');
          gsap.set([...chips], { opacity: 0, y: 20 });
          ScrollTrigger.create({
            trigger: techWrap, start: 'top 88%',
            onEnter: () => {
              chips.forEach((chip, i) => {
                animate(chip, { opacity: 1, y: 0 }, {
                  duration: 0.4,
                  delay: i * 0.07,
                  easing: 'ease-out',
                });
              });
            },
          });
        });
      }
    })();

    /* ────────────────────────────────────────────────────
       6.  SKILLS — bars animated with Motion One + count-up
    ──────────────────────────────────────────────────── */
    (function skillsAnim() {
      const bars = document.querySelectorAll('.skill-bar-fill');
      if (!bars.length) return;

      // Skill bars: also trigger via IO for robustness
      bars.forEach(bar => {
        const pct = parseInt(bar.dataset.pct, 10) || 0;
        gsap.set(bar, { width: '0%' });

        const barIO = new IntersectionObserver((entries) => {
          entries.forEach(e => {
            if (!e.isIntersecting) return;
            barIO.disconnect();
            if (animate) {
              animate(bar, { width: pct + '%' }, {
                duration: 1.2,
                delay: 0.1,
                easing: [0.25, 1, 0.5, 1],
              });
            } else {
              bar.style.width = pct + '%';
            }
            const pctLabel = bar.closest('.skill-bar-item')?.querySelector('.skill-bar-pct');
            if (pctLabel) {
              const obj = { val: 0 };
              gsap.to(obj, {
                val: pct, duration: 1.3,
                ease: 'power2.out',
                onUpdate: () => { pctLabel.textContent = Math.round(obj.val); },
                onComplete: () => { pctLabel.textContent = pct; },
              });
            }
          });
        }, { threshold: 0.2 });
        barIO.observe(bar);
      });

      // Skill bar items — stagger entrance via IntersectionObserver
      // (IO is immune to GSAP position-timing issues on file:// protocol)
      const items = document.querySelectorAll('.skill-bar-item');
      gsap.set([...items], { opacity: 0, x: -50 });

      const skillsIO = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            gsap.to([...items], {
              opacity: 1,
              x: 0,
              stagger: 0.09,
              duration: 0.85,
              ease: EASE_BACK,
            });
            skillsIO.disconnect();
          }
        });
      }, { threshold: 0.1 });

      const skillsSection = document.getElementById('skills');
      if (skillsSection) skillsIO.observe(skillsSection);
    })();

    /* ────────────────────────────────────────────────────
       7.  AI TOOLS — flip-card entrance
    ──────────────────────────────────────────────────── */
    (function aiToolsAnim() {
      const cards = document.querySelectorAll('.ai-card');
      if (!cards.length) return;

      gsap.set([...cards], { opacity: 0, y: 60, scale: 0.85, rotationY: -20 });

      ScrollTrigger.create({
        trigger: '#ai-tools',
        start: 'top 75%',
        onEnter: () => {
          gsap.to([...cards], {
            opacity: 1, y: 0, scale: 1, rotationY: 0,
            stagger: 0.1,
            duration: 0.9,
            ease: EASE_BACK,
          });
        },
      });

      // Icon bounce on hover
      cards.forEach(card => {
        const icon = card.querySelector('.ai-icon');
        if (!icon) return;
        card.addEventListener('mouseenter', () => {
          gsap.to(icon, { y: -8, scale: 1.25, duration: 0.35, ease: EASE_BACK });
        });
        card.addEventListener('mouseleave', () => {
          gsap.to(icon, { y: 0, scale: 1, duration: 0.4, ease: EASE_OUT });
        });
      });
    })();

    /* ────────────────────────────────────────────────────
       8.  PORTFOLIO GRID — stagger reveal (GSAP only)
    ──────────────────────────────────────────────────── */
    (function portfolioAnim() {
      /* Disabled: portfolio is now a static 3-col grid, all items
         visible at once. No fade-in, no image parallax (which was
         shifting images out of frame and leaving cards looking dim). */
      const items = document.querySelectorAll('.port-item');
      items.forEach(el => {
        el.classList.add('visible');
        // Wipe any inline styles GSAP / other scripts may have set
        el.style.opacity = '';
        el.style.transform = '';
        const img = el.querySelector('img');
        if (img) { img.style.transform = ''; img.style.opacity = ''; }
      });
    })();

    /* ────────────────────────────────────────────────────
       9.  PORTFOLIO HEADER  — animated section label
    ──────────────────────────────────────────────────── */
    (function portfolioHeaderAnim() {
      const header = document.querySelector('.portfolio-header');
      if (!header) return;
      const label = header.querySelector('.section-label');
      const head  = header.querySelector('.section-heading');
      const btns  = header.querySelectorAll('.filter-btn');

      if (label) {
        gsap.from(label, {
          scrollTrigger: { trigger: label, start: 'top 88%' },
          x: -50, opacity: 0, duration: 0.8, ease: EASE_OUT,
        });
      }
      if (btns.length) {
        gsap.from([...btns], {
          scrollTrigger: { trigger: btns[0], start: 'top 90%' },
          y: 30, opacity: 0, stagger: 0.07, duration: 0.6, ease: EASE_BACK,
        });
      }
    })();

    /* ────────────────────────────────────────────────────
       10. SECTION HEADINGS — generic scrub reveal
    ──────────────────────────────────────────────────── */
    (function sectionHeadingsAnim() {
      // The existing JS already handles .section-heading with IntersectionObserver;
      // we enhance with a horizontal clip-path scrub for flair
      document.querySelectorAll('.section-heading').forEach(h => {
        gsap.fromTo(h,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: h,
              start: 'top 82%',
              end: 'top 55%',
              scrub: 0.8,
            },
          }
        );
      });
    })();

    /* ────────────────────────────────────────────────────
       11. CONTACT — dramatic entrance
    ──────────────────────────────────────────────────── */
    (function contactAnim() {
      const section = document.getElementById('contact');
      if (!section) return;

      const heading = section.querySelector('.contact-heading');
      const sub     = section.querySelector('.contact-sub');
      const links   = section.querySelector('.contact-links');

      /* IMPORTANT: these elements have class="reveal" which sets opacity:0 in CSS.
         We must use fromTo with explicit "to" opacity:1 so GSAP overrides the CSS. */

      if (heading) {
        gsap.fromTo(heading,
          { y: 80, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1,
            scrollTrigger: { trigger: heading, start: 'top 85%' },
            duration: 1.1, ease: EASE_BACK,
            onComplete: () => heading.classList.add('visible'),
          }
        );
      }
      if (sub) {
        gsap.fromTo(sub,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1,
            scrollTrigger: { trigger: sub, start: 'top 90%' },
            duration: 0.9, delay: 0.15, ease: EASE_OUT,
            onComplete: () => sub.classList.add('visible'),
          }
        );
      }
      if (links) {
        gsap.fromTo([...links.children],
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1,
            scrollTrigger: { trigger: links, start: 'top 92%' },
            stagger: 0.15, duration: 0.7, ease: EASE_BACK,
            onComplete: () => links.classList.add('visible'),
          }
        );
      }
    })();

    /* ────────────────────────────────────────────────────
       12. FOOTER — fade up
    ──────────────────────────────────────────────────── */
    (function footerAnim() {
      const footer = document.querySelector('footer');
      if (!footer) return;
      gsap.from([...footer.children], {
        scrollTrigger: { trigger: footer, start: 'top 95%' },
        y: 30, opacity: 0, stagger: 0.15, duration: 0.7, ease: EASE_OUT,
      });
    })();

    /* ────────────────────────────────────────────────────
       13. NAV links — underline animate with Motion One
    ──────────────────────────────────────────────────── */
    (function navAnim() {
      if (!animate) return;
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.addEventListener('mouseenter', () => {
          animate(a, { color: '#ff4d00' }, { duration: 0.2 });
        });
        a.addEventListener('mouseleave', () => {
          animate(a, { color: '' }, { duration: 0.25 });
        });
      });
    })();

    /* ────────────────────────────────────────────────────
       14. SCROLL PROGRESS BAR (top of viewport)
    ──────────────────────────────────────────────────── */
    (function progressBar() {
      const bar = document.getElementById('gsap-progress-bar');
      if (!bar || !animate) return;
      scroll(({ y }) => {
        const pct = y.progress * 100;
        bar.style.width = pct + '%';
      });
    })();

    /* ────────────────────────────────────────────────────
       15. MARQUEE — Motion One scroll-speed boost
    ──────────────────────────────────────────────────── */
    (function marqueeBoost() {
      const track = document.querySelector('.marquee-track');
      if (!track || !scroll) return;
      let lastY = 0;
      scroll(({ y }) => {
        const delta = y.velocity || 0;
        const speed = Math.max(0.3, Math.min(3, 1 + Math.abs(delta) / 2000));
        track.style.animationPlayState = 'running';
        track.style.animationDuration  = (30 / speed) + 's';
        lastY = y.current;
      });
    })();

    /* ────────────────────────────────────────────────────
       16. IMAGE PARALLAX  — all port-item images, refined
    ──────────────────────────────────────────────────── */
    // Already handled in section 8 above.

    /* ────────────────────────────────────────────────────
       17. Refresh ScrollTrigger after fonts/images load
    ──────────────────────────────────────────────────── */
    window.addEventListener('load', () => ScrollTrigger.refresh());

    console.log('[scroll-animations] ✓ GSAP + Motion One animations ready');
  }

})();
