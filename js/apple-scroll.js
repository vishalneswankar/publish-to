/* ================================================================
   apple-scroll.js  —  Apple-grade GSAP ScrollTrigger effects
   Portfolio: Vishal Neswankar
   ================================================================
   Effects:
   1. Hero zoom-out (scale 1 → 0.78, blur appears)
   2. Word-by-word opacity scrub  (Apple "built for intelligence")
   3. Pinned feature showcase    (Apple product page steps)
   4. Horizontal scroll strip    (Apple carousel snapping)
   5. Animated stats counter     (Apple big numbers)
   6. Magnetic cursor            (Apple-feel pointer attraction)
   7. Smooth lerp inertia scroll (buttery page feel)
   8. Section background color transitions
================================================================ */

(function () {
  'use strict';

  /* ── Poll until GSAP ready ── */
  let _tries = 0;
  const _poll = setInterval(() => {
    if (window.gsap && window.ScrollTrigger) {
      clearInterval(_poll);
      init();
    } else if (++_tries > 120) {
      clearInterval(_poll);
    }
  }, 50);

  /* ================================================================
     INIT
  ================================================================ */
  function init() {
    const gsap          = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ── 1. SMOOTH LERP SCROLL (custom, no plugin needed) ── */
    initSmoothScroll();

    /* ── 2. HERO APPLE ZOOM-OUT ── */
    initHeroZoom(gsap, ScrollTrigger);

    /* ── 3. WORD-BY-WORD OPACITY SCRUB ── */
    initWordScrub(gsap, ScrollTrigger);

    /* ── 4. PINNED FEATURE SHOWCASE ── */
    initFeatureShowcase(gsap, ScrollTrigger);

    /* ── 5. HORIZONTAL SCROLL STRIP ── */
    initHorizontalScroll(gsap, ScrollTrigger);

    /* ── 6. ANIMATED STATS COUNTER ── */
    initStatsCounter(gsap, ScrollTrigger);

    /* ── 7. MAGNETIC CURSOR ── */
    if (!prefersReduced) initMagneticCursor(gsap);

    /* ── 8. BACKGROUND COLOR TRANSITIONS ── */
    initBgTransitions(gsap, ScrollTrigger);

    /* ── Refresh on load ── */
    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
      console.log('[apple-scroll] ✓ Apple-style scroll effects active');
    });
  }

  /* ================================================================
     1. SMOOTH LERP SCROLL
        Pure lerp on scrollY — gives the butter Apple feel without
        needing ScrollSmoother (a Club GSAP plugin).
  ================================================================ */
  function initSmoothScroll() {
    /* Skip on mobile/touch devices where native inertia is better */
    if ('ontouchstart' in window) return;

    let current = 0;
    let target  = 0;
    const ease  = 0.09; // lower = more inertia (0.05 very slow, 0.15 fast)
    let rafId   = null;
    let ticking = false;

    /* Use a spacer + fixed body approach only if no transform conflicts */
    /* For safety we apply lerp via transform on a single wrapper div */
    const wrapper = document.getElementById('smooth-root');
    if (!wrapper) return; // wrapper injected in CSS section

    const body = document.body;

    function setHeight() {
      body.style.height = wrapper.scrollHeight + 'px';
    }

    function lerp(a, b, t) { return a + (b - a) * t; }

    function tick() {
      target  = window.scrollY;
      current = lerp(current, target, ease);
      const diff = Math.abs(target - current);

      wrapper.style.transform = `translateY(${-current}px)`;

      if (diff > 0.5) {
        rafId = requestAnimationFrame(tick);
      } else {
        current = target;
        wrapper.style.transform = `translateY(${-current}px)`;
        rafId = null;
      }
    }

    window.addEventListener('scroll', () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }, { passive: true });

    window.addEventListener('resize', setHeight);
    setHeight();
    tick();
  }

  /* ================================================================
     2. HERO ZOOM-OUT
        As user scrolls past hero, the content shrinks + blurs.
        Identical to Apple iPhone reveal page.
  ================================================================ */
  function initHeroZoom(gsap, ST) {
    const wrap  = document.getElementById('hero-zoom-wrap');
    const inner = document.getElementById('hero-zoom-inner');
    if (!wrap || !inner) return;

    /* Scale down + fade + slight blur as scroll begins */
    gsap.to(inner, {
      scale: 0.72,
      opacity: 0,
      filter: 'blur(18px)',
      y: -60,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      },
    });

    /* The hero section itself: clip-path contracts giving an iris-close effect */
    gsap.to('#hero', {
      clipPath: 'inset(8% 8% 8% 8% round 24px)',
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: '20% top',
        end: 'bottom top',
        scrub: 1,
      },
    });
  }

  /* ================================================================
     3. WORD-BY-WORD OPACITY SCRUB
        Each word starts dim (0.12 opacity) and brightens to 1
        as it passes the vertical mid-point of the viewport.
        Identical to Apple's "Built for intelligence" text effect.
  ================================================================ */
  function initWordScrub(gsap, ST) {
    const section = document.getElementById('word-scrub-section');
    const sticky  = document.getElementById('word-scrub-sticky');
    const para    = document.getElementById('word-scrub-text');
    if (!section || !para) return;

    const text  = para.dataset.text || para.textContent.trim();
    const words = text.split(' ');

    /* Build spans */
    para.innerHTML = words.map(w =>
      `<span class="ws-word">${w}</span>`
    ).join(' ');

    const wordEls = para.querySelectorAll('.ws-word');

    /* Each word animates from dim → bright at its own scrub position */
    wordEls.forEach((word, i) => {
      const Progress_start = i       / words.length;
      const Progress_end   = (i + 1) / words.length;

      gsap.fromTo(word,
        { opacity: 0.1, color: 'rgba(240,237,230,0.15)' },
        {
          opacity: 1,
          color: 'rgba(240,237,230,1)',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: `top+=${Progress_start * 80}% center`,
            end:   `top+=${Progress_end   * 80}% center`,
            scrub: true,
          },
        }
      );
    });
  }

  /* ================================================================
     4. PINNED FEATURE SHOWCASE
        Apple-style: section pinned, content steps through 4 panels
        Left: large visual icon.  Right: text changes each step.
  ================================================================ */
  function initFeatureShowcase(gsap, ST) {
    const section   = document.getElementById('feature-showcase');
    const sticky    = document.getElementById('feature-sticky');
    const steps     = [...document.querySelectorAll('.feature-step')];
    const icons     = [...document.querySelectorAll('.feature-icon')];
    const ring      = document.getElementById('feature-ring');
    const progBar   = document.getElementById('feature-progress-bar');
    const bgCircle  = document.querySelector('.feature-bg-circle');
    if (!section || !steps.length) return;

    const STEPS    = steps.length; // 4
    const COLORS   = ['#ff4d00', '#00d4ff', '#b8ff3c', '#ff4d00'];
    let   current  = -1;

    /* Hide all steps initially */
    gsap.set(steps, { opacity: 0, y: 60, position: 'absolute' });
    gsap.set(icons, { opacity: 0, scale: 0.5 });
    gsap.set(steps[0], { opacity: 1, y: 0 });
    gsap.set(icons[0], { opacity: 1, scale: 1 });

    /* Helper: transition to a step */
    function goToStep(idx) {
      if (idx === current || idx < 0 || idx >= STEPS) return;
      const prev = current;
      current    = idx;

      /* Out */
      if (prev >= 0) {
        gsap.to(steps[prev], { opacity: 0, y: -40, duration: 0.5, ease: 'power2.in',
          onComplete: () => { steps[prev].style.pointerEvents = 'none'; } });
        gsap.to(icons[prev], { opacity: 0, scale: 0.6, duration: 0.4, ease: 'power2.in' });
      }
      /* In */
      steps[idx].style.pointerEvents = 'auto';
      gsap.fromTo(steps[idx],
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.1 }
      );
      gsap.fromTo(icons[idx],
        { opacity: 0, scale: 0.4, rotation: -15 },
        { opacity: 1, scale: 1, rotation: 0, duration: 0.7, ease: 'back.out(1.7)', delay: 0.05 }
      );

      /* Accent color shift */
      if (bgCircle) {
        gsap.to(bgCircle, {
          background: `radial-gradient(circle, ${COLORS[idx]}22 0%, transparent 70%)`,
          duration: 0.6,
        });
      }
      if (ring) {
        gsap.to(ring, { borderColor: COLORS[idx], duration: 0.4 });
      }
    }

    /* Progress tracker */
    function updateProgress(pct) {
      if (progBar) progBar.style.width = pct + '%';
      const stepIdx = Math.min(STEPS - 1, Math.floor(pct / 100 * STEPS));
      goToStep(stepIdx);
    }

    /* Pin + scrub
       end = exactly STEPS × viewport so last step fills screen
       with zero dead-scroll gap after pin releases */
    ST.create({
      trigger: section,
      start: 'top top',
      end: `+=${window.innerHeight * STEPS}`,
      pin: sticky,
      pinSpacing: true,
      scrub: false,
      onUpdate: self => updateProgress(self.progress * 100),
    });

    /* Initial step */
    goToStep(0);
  }

  /* ================================================================
     5. HORIZONTAL SCROLL STRIP
        Section pins. As user scrolls DOWN the page, cards slide LEFT.
        Classic Apple horizontal scroll (AirPods, Mac lineup pages).
  ================================================================ */
  function initHorizontalScroll(gsap, ST) {
    /* Disabled: section is now a normal 3-column grid (no horizontal scroll). */
    const section = document.getElementById('hscroll-section');
    if (section) section.style.height = 'auto';
    return;
    /* eslint-disable no-unreachable */
    const sticky  = document.getElementById('hscroll-sticky');
    const track   = document.getElementById('hscroll-track');
    const dots    = [...document.querySelectorAll('.hscroll-dot')];
    const cards   = [...document.querySelectorAll('.hscroll-card')];
    if (!section || !track || !cards.length) return;

    /* Wait for layout, then build */
    function getTotalX() {
      const cardW  = cards[0].offsetWidth;
      const gap    = 24;
      const total  = cards.length * (cardW + gap) - gap + 120;
      return Math.max(0, total - window.innerWidth + 120);
    }

    let tl = null;

    function build() {
      /* Kill previous */
      if (tl) {
        tl.scrollTrigger && tl.scrollTrigger.kill();
        tl.kill();
      }
      ST.getAll().filter(t => t.vars.id === 'hscroll').forEach(t => t.kill());

      const totalX = getTotalX();

      /* Set section height explicitly so pinSpacing doesn't balloon */
      section.style.height = (window.innerHeight + totalX) + 'px';

      tl = gsap.timeline({
        scrollTrigger: {
          id: 'hscroll',
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          pin: sticky,
          pinSpacing: false, /* section height is already set manually */
          scrub: 1.2,
          onUpdate: self => {
            const idx = Math.min(dots.length - 1, Math.floor(self.progress * dots.length));
            dots.forEach((d, i) => d.classList.toggle('active', i === idx));
          },
        },
      });

      tl.to(track, { x: -totalX, ease: 'none' });
    }

    /* Build after fonts + images settle */
    if (document.readyState === 'complete') {
      build();
    } else {
      window.addEventListener('load', build, { once: true });
    }

    window.addEventListener('resize', () => {
      section.style.height = '';
      ST.refresh();
      setTimeout(build, 100);
    });

    /* Drag support */
    let isDragging = false, startX = 0, startScroll = 0;
    track.addEventListener('mousedown', e => {
      isDragging  = true;
      startX      = e.clientX;
      startScroll = window.scrollY;
      track.style.cursor = 'grabbing';
    });
    window.addEventListener('mousemove', e => {
      if (!isDragging) return;
      window.scrollTo(0, startScroll + (startX - e.clientX) * 2);
    });
    window.addEventListener('mouseup', () => {
      isDragging = false;
      track.style.cursor = '';
    });
  }

  /* ================================================================
     6. ANIMATED STATS COUNTER
        Big numbers count up as the section enters.
        Apple always uses massive numbers to impress.
  ================================================================ */
  function initStatsCounter(gsap, ST) {
    const section = document.getElementById('stats-section');
    if (!section) return;

    const nums = [...section.querySelectorAll('.apl-stat-num')];

    /* Initial state — numbers invisible */
    gsap.set(nums, { opacity: 0, y: 40 });

    ST.create({
      trigger: section,
      start: 'top 70%',
      once: true,
      onEnter: () => {
        nums.forEach((el, i) => {
          const target = parseInt(el.dataset.target, 10) || 0;
          const obj    = { val: 0 };

          gsap.to(el, { opacity: 1, y: 0, duration: 0.7, delay: i * 0.12, ease: 'back.out(1.4)' });
          gsap.to(obj, {
            val: target,
            duration: 2,
            delay: i * 0.12 + 0.3,
            ease: 'power2.out',
            onUpdate: () => { el.textContent = Math.round(obj.val); },
            onComplete: () => { el.textContent = target; },
          });
        });

        /* Stat labels */
        gsap.from(section.querySelectorAll('.apl-stat-label, .apl-stat-plus'), {
          opacity: 0, y: 20, stagger: 0.08, duration: 0.7, delay: 0.4, ease: 'power2.out',
        });
      },
    });
  }

  /* ================================================================
     7. MAGNETIC CURSOR
        Cursor is attracted to buttons/links — Apple's magnetic
        trackpad feel translated to mouse interactions.
  ================================================================ */
  function initMagneticCursor(gsap) {
    /* Exclude port-item and hscroll-card from magnetic cursor —
       they interfere with GSAP layout/scroll transforms */
    const MAGNETIC_TARGETS = 'nav a, .nav-logo, button:not(.lb-close), .ai-card, .filter-btn';
    const STRENGTH = 0.28;

    document.querySelectorAll(MAGNETIC_TARGETS).forEach(el => {
      el.addEventListener('mousemove', e => {
        const rect   = el.getBoundingClientRect();
        const cx     = rect.left + rect.width  / 2;
        const cy     = rect.top  + rect.height / 2;
        const distX  = (e.clientX - cx) * STRENGTH;
        const distY  = (e.clientY - cy) * STRENGTH;

        gsap.to(el, {
          x: distX,
          y: distY,
          duration: 0.4,
          ease: 'power2.out',
        });
      });

      el.addEventListener('mouseleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' });
      });
    });
  }

  /* ================================================================
     8. BACKGROUND COLOR TRANSITIONS
        Sections tint the page bg as they enter scroll position.
        Apple uses this heavily for product reveal pages.
  ================================================================ */
  function initBgTransitions(gsap, ST) {
    const bgCanvas = document.getElementById('bg-canvas');
    const root     = document.documentElement;

    const scheme = [
      { trigger: '#hero',            bg: '#030308' },
      { trigger: '#word-scrub-section', bg: '#04040c' },
      { trigger: '#about',           bg: '#050510' },
      { trigger: '#feature-showcase',bg: '#060614' },
      { trigger: '#experience',      bg: '#040410' },
      { trigger: '#projects',        bg: '#030308' },
      { trigger: '#hscroll-section', bg: '#060a08' },
      { trigger: '#skills',          bg: '#040408' },
      { trigger: '#ai-tools',        bg: '#08050a' },
      { trigger: '#stats-section',   bg: '#030308' },
      { trigger: '#contact',         bg: '#030308' },
    ];

    scheme.forEach(({ trigger, bg }) => {
      const el = document.querySelector(trigger);
      if (!el) return;
      ST.create({
        trigger: el,
        start: 'top 60%',
        end: 'bottom 40%',
        onEnter:      () => gsap.to('body', { backgroundColor: bg, duration: 0.9, ease: 'power2.out' }),
        onEnterBack:  () => gsap.to('body', { backgroundColor: bg, duration: 0.9, ease: 'power2.out' }),
      });
    });
  }

})();
