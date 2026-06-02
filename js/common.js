// ─── PAGE LOADER (UX/UI Design Canvas) ───
(function () {
  const loader   = document.getElementById('loader');
  if (!loader) return;
  const layersEl = document.getElementById('ld-layers');
  const artEl    = document.getElementById('ld-art');
  const cursorEl = document.getElementById('ld-figcursor');
  const toolsEl  = document.getElementById('ld-tools');
  const statusEl = document.getElementById('ld-status');
  const progEl   = document.getElementById('ld-progress');
  const pctEl    = document.getElementById('ld-pct');

  const SVG_NS = 'http://www.w3.org/2000/svg';
  let skipped  = false;
  const sleep  = (ms) => new Promise(r => setTimeout(r, skipped ? 0 : ms));

  /* Map progress % → status label */
  const STATUSES = [
    [0,   'Opening canvas...'],
    [12,  'Setting up frame...'],
    [26,  'Applying color tokens...'],
    [42,  'Building components...'],
    [58,  'Composing layout...'],
    [74,  'Wiring prototype...'],
    [90,  'Preparing handoff...'],
    [100, '✓  Ready'],
  ];

  function setProgress(pct) {
    progEl.style.width = pct + '%';
    pctEl.textContent  = Math.round(pct) + '%';
    for (let i = STATUSES.length - 1; i >= 0; i--) {
      if (pct >= STATUSES[i][0]) { statusEl.textContent = STATUSES[i][1]; break; }
    }
  }

  function setTool(tool) {
    toolsEl.querySelectorAll('.ld-tool').forEach(el => {
      el.classList.toggle('active', el.dataset.tool === tool);
    });
  }

  function moveCursor(x, y) {
    // x,y are SVG viewBox coords (0–360 × 0–230); map to canvas %
    const px = (x / 360) * 100;
    const py = (y / 230) * 100;
    cursorEl.style.left = px + '%';
    cursorEl.style.top  = py + '%';
  }

  function addLayer(name, icoCls) {
    // Mark previous as inactive
    layersEl.querySelectorAll('.ld-layer.active').forEach(el => el.classList.remove('active'));
    const row = document.createElement('div');
    row.className = 'ld-layer active';
    const ico = document.createElement('span');
    ico.className = 'ld-layer-ico ' + (icoCls || '');
    const label = document.createElement('span');
    label.textContent = name;
    row.appendChild(ico);
    row.appendChild(label);
    layersEl.appendChild(row);
  }

  function svgEl(tag, attrs, cls) {
    const el = document.createElementNS(SVG_NS, tag);
    if (cls) el.setAttribute('class', cls);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    artEl.appendChild(el);
    return el;
  }

  /* Each step:
     - move design cursor to focal point
     - switch tool
     - add a layer row
     - append SVG element(s) with entrance animation
     - bump progress
  */
  const STEPS = [
    // 1. Frame
    async () => {
      setTool('frame'); addLayer('Frame / Desktop', 'ico-frame'); moveCursor(180, 115);
      svgEl('rect', { x: 8, y: 8, width: 344, height: 214, rx: 6,
        fill: 'none', stroke: '#ff4d00', 'stroke-width': 1.2, opacity: 0.85 }, 'draw');
      // Frame label
      const t = svgEl('text', { x: 12, y: 4, 'font-family': 'Space Mono, monospace',
        'font-size': 6, fill: '#ff4d00', opacity: 0.7 }, 'fade');
      t.textContent = 'Desktop · 1440';
    },
    // 2. Color tokens (swatches strip)
    async () => {
      setTool('rect'); addLayer('Tokens / Color', 'ico-card'); moveCursor(60, 30);
      const colors = ['#ff4d00', '#00d4ff', '#b8ff3c', '#f0ede6', '#1a1a2e'];
      colors.forEach((c, i) => {
        const r = svgEl('rect', { x: 18 + i * 16, y: 18, width: 12, height: 12, rx: 2,
          fill: c, stroke: 'rgba(255,255,255,0.15)', 'stroke-width': 0.5 }, 'pop');
        r.style.animationDelay = (i * 60) + 'ms';
      });
    },
    // 3. Navigation bar
    async () => {
      setTool('rect'); addLayer('Navigation', 'ico-card'); moveCursor(280, 30);
      svgEl('rect', { x: 100, y: 18, width: 244, height: 12, rx: 2,
        fill: 'rgba(255,255,255,0.04)', stroke: 'rgba(255,255,255,0.1)', 'stroke-width': 0.5 }, 'pop');
      // nav items
      ['Work','About','Contact'].forEach((_, i) => {
        const d = svgEl('rect', { x: 108 + i * 22, y: 22, width: 16, height: 4, rx: 1,
          fill: 'rgba(240,237,230,0.55)' }, 'pop');
        d.style.animationDelay = (120 + i * 50) + 'ms';
      });
    },
    // 4. Hero heading
    async () => {
      setTool('text'); addLayer('H1 / Hero', 'ico-text'); moveCursor(80, 70);
      const h1 = svgEl('rect', { x: 18, y: 50, width: 200, height: 14, rx: 2,
        fill: '#f0ede6' }, 'pop');
      const h2 = svgEl('rect', { x: 18, y: 70, width: 140, height: 10, rx: 2,
        fill: 'rgba(240,237,230,0.55)' }, 'pop');
      h2.style.animationDelay = '120ms';
      const sub = svgEl('rect', { x: 18, y: 88, width: 220, height: 4, rx: 1,
        fill: 'rgba(240,237,230,0.25)' }, 'pop');
      sub.style.animationDelay = '240ms';
    },
    // 5. CTA button
    async () => {
      setTool('rect'); addLayer('Button / Primary', 'ico-button'); moveCursor(60, 110);
      svgEl('rect', { x: 18, y: 102, width: 70, height: 18, rx: 9,
        fill: '#ff4d00' }, 'pop');
      const label = svgEl('rect', { x: 30, y: 108, width: 46, height: 6, rx: 1,
        fill: '#03030a' }, 'pop');
      label.style.animationDelay = '160ms';
    },
    // 6. Hero image / placeholder
    async () => {
      setTool('frame'); addLayer('Image / Hero', 'ico-image'); moveCursor(290, 80);
      svgEl('rect', { x: 240, y: 50, width: 104, height: 70, rx: 4,
        fill: 'url(#ldGrad)', stroke: 'rgba(0,212,255,0.4)', 'stroke-width': 0.6 }, 'pop');
      // Gradient def
      const defs = document.createElementNS(SVG_NS, 'defs');
      defs.innerHTML = '<linearGradient id="ldGrad" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#00d4ff" stop-opacity="0.55"/>' +
        '<stop offset="100%" stop-color="#ff4d00" stop-opacity="0.6"/></linearGradient>';
      artEl.insertBefore(defs, artEl.firstChild);
      // Diagonal accent
      const d = svgEl('path', { d: 'M 240 120 L 344 50', stroke: '#f0ede6',
        'stroke-width': 0.4, opacity: 0.3, fill: 'none' }, 'draw');
      d.style.animationDelay = '180ms';
    },
    // 7. Component cards
    async () => {
      setTool('frame'); addLayer('Cards / Projects', 'ico-card'); moveCursor(90, 170);
      [18, 130, 242].forEach((x, i) => {
        const card = svgEl('rect', { x, y: 138, width: 100, height: 70, rx: 4,
          fill: 'rgba(255,255,255,0.04)', stroke: 'rgba(255,255,255,0.12)', 'stroke-width': 0.6 }, 'pop');
        card.style.animationDelay = (i * 90) + 'ms';
        // thumbnail
        const thumb = svgEl('rect', { x: x + 6, y: 144, width: 88, height: 32, rx: 2,
          fill: i === 0 ? 'rgba(255,77,0,0.35)' : i === 1 ? 'rgba(0,212,255,0.3)' : 'rgba(184,255,60,0.3)' }, 'pop');
        thumb.style.animationDelay = (i * 90 + 80) + 'ms';
        // title line
        const t1 = svgEl('rect', { x: x + 6, y: 182, width: 60, height: 4, rx: 1,
          fill: 'rgba(240,237,230,0.7)' }, 'pop');
        t1.style.animationDelay = (i * 90 + 140) + 'ms';
        const t2 = svgEl('rect', { x: x + 6, y: 192, width: 40, height: 3, rx: 1,
          fill: 'rgba(240,237,230,0.3)' }, 'pop');
        t2.style.animationDelay = (i * 90 + 180) + 'ms';
      });
    },
    // 8. Prototype flow arrows
    async () => {
      setTool('move'); addLayer('Prototype / Flow', 'ico-flow'); moveCursor(180, 170);
      // arrowhead marker
      const defs = document.createElementNS(SVG_NS, 'defs');
      defs.innerHTML = '<marker id="ldArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">' +
        '<path d="M 0 0 L 8 4 L 0 8 z" fill="#00d4ff"/></marker>';
      artEl.appendChild(defs);
      const a1 = svgEl('path', { d: 'M 118 173 C 130 165, 130 165, 130 173',
        stroke: '#00d4ff', 'stroke-width': 1, fill: 'none',
        'stroke-dasharray': '3 2', 'marker-end': 'url(#ldArrow)' }, 'draw');
      const a2 = svgEl('path', { d: 'M 230 173 C 242 165, 242 165, 242 173',
        stroke: '#00d4ff', 'stroke-width': 1, fill: 'none',
        'stroke-dasharray': '3 2', 'marker-end': 'url(#ldArrow)' }, 'draw');
      a2.style.animationDelay = '180ms';
    },
  ];

  function dismiss() {
    loader.classList.add('ld-done');
    setTimeout(() => { loader.style.display = 'none'; document.body.style.overflow = ''; }, 700);
  }

  async function run() {
    document.body.style.overflow = 'hidden';
    for (let i = 0; i < STEPS.length; i++) {
      await STEPS[i]();
      await sleep(360);
      setProgress(Math.round((i + 1) / STEPS.length * 93));
    }
    await sleep(220);
    setProgress(100);
    await sleep(480);
    dismiss();
  }

  function skip() { skipped = true; setProgress(100); dismiss(); }
  loader.addEventListener('click', skip, { once: true });
  document.addEventListener('keydown', skip, { once: true });

  run();
})();

// ─── CUSTOM CURSOR ───
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursor-trail');
let mx = 0, my = 0, tx = 0, ty = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
});
function animTrail() {
  tx += (mx - tx) * 0.15;
  ty += (my - ty) * 0.15;
  trail.style.left = tx + 'px'; trail.style.top = ty + 'px';
  requestAnimationFrame(animTrail);
}
animTrail();
document.querySelectorAll('a, .skill-tag, .ai-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '36px'; cursor.style.height = '36px';
    cursor.style.background = 'rgba(255,77,0,0.2)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '18px'; cursor.style.height = '18px';
    cursor.style.background = 'transparent';
  });
});

// â”€â”€â”€ THREE.JS BACKGROUND â”€â”€â”€
const canvas = document.getElementById('bg-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000, 0);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 30;

// Particle field
const particleGeo = new THREE.BufferGeometry();
const N = 2000;
const positions = new Float32Array(N * 3);
const colors = new Float32Array(N * 3);
for (let i = 0; i < N; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 200;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
  const r = Math.random();
  if (r < 0.33) { colors[i*3]=1; colors[i*3+1]=0.3; colors[i*3+2]=0; }
  else if (r < 0.66) { colors[i*3]=0; colors[i*3+1]=0.83; colors[i*3+2]=1; }
  else { colors[i*3]=0.72; colors[i*3+1]=1; colors[i*3+2]=0.24; }
}
particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
const particleMat = new THREE.PointsMaterial({ size: 0.4, vertexColors: true, transparent: true, opacity: 0.6, sizeAttenuation: true });
const particles = new THREE.Points(particleGeo, particleMat);
scene.add(particles);

// Grid lines
const gridHelper = new THREE.GridHelper(200, 40, 0xff4d00, 0x111122);
gridHelper.position.y = -30;
gridHelper.material.opacity = 0.15;
gridHelper.material.transparent = true;
scene.add(gridHelper);

// Moving wireframe shapes
const shapes = [];
const geoms = [
  new THREE.IcosahedronGeometry(4, 0),
  new THREE.OctahedronGeometry(3, 0),
  new THREE.TetrahedronGeometry(3, 0),
];
for (let i = 0; i < 6; i++) {
  const geo = geoms[i % 3];
  const mat = new THREE.MeshBasicMaterial({
    color: i % 2 === 0 ? 0xff4d00 : 0x00d4ff,
    wireframe: true, transparent: true, opacity: 0.12
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(
    (Math.random() - 0.5) * 80,
    (Math.random() - 0.5) * 60,
    (Math.random() - 0.5) * 40 - 20
  );
  mesh.userData = {
    rx: (Math.random() - 0.5) * 0.008,
    ry: (Math.random() - 0.5) * 0.012,
    floatY: Math.random() * Math.PI * 2,
    floatSpeed: 0.005 + Math.random() * 0.01
  };
  scene.add(mesh);
  shapes.push(mesh);
}

let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', e => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
});

let scrollY = 0;
window.addEventListener('scroll', () => { scrollY = window.scrollY; });

function animThree() {
  requestAnimationFrame(animThree);
  const t = Date.now() * 0.001;
  particles.rotation.y = t * 0.03;
  particles.rotation.x = t * 0.01;
  gridHelper.position.y = -30 + scrollY * 0.02;
  camera.position.x += (mouseX * 8 - camera.position.x) * 0.02;
  camera.position.y += (mouseY * 5 - camera.position.y) * 0.02;
  camera.lookAt(0, 0, 0);
  shapes.forEach(m => {
    m.rotation.x += m.userData.rx;
    m.rotation.y += m.userData.ry;
    m.userData.floatY += m.userData.floatSpeed;
    m.position.y += Math.sin(m.userData.floatY) * 0.03;
  });
  renderer.render(scene, camera);
}
animThree();

window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});

// â”€â”€â”€ NAV SCROLL â”€â”€â”€
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 80);
});

// â”€â”€â”€ SCROLL REVEAL â”€â”€â”€
const revealEls = document.querySelectorAll('.reveal, .exp-item, .skill-bar-item, .ai-card, .proj-card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.classList.contains('ai-card')
        ? Array.from(el.parentElement.children).indexOf(el) * 80
        : el.classList.contains('skill-bar-item')
        ? Array.from(el.parentElement.children).indexOf(el) * 100
        : 0;
      setTimeout(() => {
        el.classList.add('visible');
        // animate skill bars
        el.querySelectorAll('.skill-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.pct + '%';
        });
      }, delay);
      // also animate direct skill bars
      if (el.classList.contains('skill-bar-item')) {
        setTimeout(() => {
          el.querySelectorAll('.skill-bar-fill').forEach(bar => {
            bar.style.width = bar.dataset.pct + '%';
          });
        }, delay + 200);
      }
      observer.unobserve(el);
    }
  });
}, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => observer.observe(el));

// Also observe skill bars container
document.querySelectorAll('.skill-bar-fill').forEach(bar => {
  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      setTimeout(() => { bar.style.width = bar.dataset.pct + '%'; }, 300);
      io.disconnect();
    }
  }, { threshold: 0.5 });
  io.observe(bar);
});

// â”€â”€â”€ HEAVY PARALLAX ENGINE â”€â”€â”€
function lerp(a, b, t) { return a + (b - a) * t; }

const parallaxMap = [
  { inner: 'crop1-inner', text: 'crop1-text', speed: 0.4, textSpeed: -0.2 },
  { inner: 'crop2-inner', text: 'crop2-text', speed: 0.5, textSpeed: -0.3 },
];
const projBgs = [
  { el: 'pbg1', speed: 0.25 },
  { el: 'pbg2', speed: 0.3 },
  { el: 'pbg3', speed: 0.35 },
];

let rafPending = false;
function onScroll() {
  if (!rafPending) {
    rafPending = true;
    requestAnimationFrame(doParallax);
  }
}
window.addEventListener('scroll', onScroll, { passive: true });

function doParallax() {
  rafPending = false;
  const sy = window.scrollY;
  const wh = window.innerHeight;

  // Crop scenes parallax
  parallaxMap.forEach(({ inner, text, speed, textSpeed }) => {
    const wrap = document.getElementById(inner);
    if (!wrap) return;
    const parent = wrap.parentElement;
    const rect = parent.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > wh) return;
    const progress = (wh / 2 - rect.top - rect.height / 2);
    wrap.style.transform = `translateY(${progress * speed}px)`;
    const textEl = document.getElementById(text);
    if (textEl) textEl.style.transform = `translateX(${progress * textSpeed * 0.5}px)`;
  });

  // Project scene parallax
  projBgs.forEach(({ el, speed }) => {
    const bg = document.getElementById(el);
    if (!bg) return;
    const rect = bg.parentElement.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > wh) return;
    const progress = wh / 2 - rect.top - rect.height / 2;
    bg.style.transform = `translateY(${progress * speed}px)`;
  });
}

// Initial call
doParallax();

// â”€â”€â”€ SECTION HEADING SPLIT ANIMATION â”€â”€â”€
document.querySelectorAll('.section-heading').forEach(h => {
  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      h.style.opacity = '1';
      h.style.transform = 'none';
      io.disconnect();
    }
  }, { threshold: 0.3 });
  h.style.opacity = '0';
  h.style.transform = 'translateY(60px)';
  h.style.transition = 'all 1s cubic-bezier(0.16,1,0.3,1)';
  io.observe(h);
});

// â”€â”€â”€ HOVER DISTORT ON PROJ CARDS â”€â”€â”€
document.querySelectorAll('.proj-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(0)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateY(0)';
  });
});

// â”€â”€â”€ TYPING GLITCH EFFECT â”€â”€â”€
const glitchEls = document.querySelectorAll('.hero-name');
setInterval(() => {
  glitchEls.forEach(el => {
    el.style.textShadow = `${(Math.random()-0.5)*6}px 0 var(--accent), ${(Math.random()-0.5)*6}px 0 var(--accent2)`;
    setTimeout(() => { el.style.textShadow = 'none'; }, 80);
  });
}, 4000);

// â”€â”€â”€ ABOUT IMAGE PARALLAX â”€â”€â”€
const aboutImg = document.querySelector('.about-img-wrap');
if (aboutImg) {
  window.addEventListener('scroll', () => {
    const rect = aboutImg.getBoundingClientRect();
    const progress = (window.innerHeight - rect.top) / window.innerHeight;
    aboutImg.style.transform = `translateY(${progress * -20}px)`;
  }, { passive: true });
}

// â”€â”€â”€ PORTFOLIO FILTER â”€â”€â”€
const filterBtns = document.querySelectorAll('.filter-btn');
const portItems  = document.querySelectorAll('.port-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    portItems.forEach((item, i) => {
      const cats = item.dataset.cat || '';
      const show = filter === 'all' || cats.includes(filter);
      item.style.transition = `opacity 0.4s ${i * 40}ms, transform 0.5s ${i * 40}ms`;
      if (show) {
        item.style.opacity = '1';
        item.style.transform = 'scale(1) translateY(0)';
        item.style.pointerEvents = '';
      } else {
        item.style.opacity = '0.12';
        item.style.transform = 'scale(0.97) translateY(8px)';
        item.style.pointerEvents = 'none';
      }
    });
  });
});

// ─── PORTFOLIO: show all items immediately (no scroll reveal) ───
portItems.forEach(el => el.classList.add('visible'));

// ─── LIGHTBOX (with gallery + visit-site buttons) ───
const lightbox    = document.getElementById('lightbox');
const lbTitle     = document.getElementById('lb-title');
const lbDesc      = document.getElementById('lb-desc');
const lbImg       = document.getElementById('lb-img');
const lbStack     = document.getElementById('lb-stack');
const lbClose     = document.getElementById('lb-close');
const lbPrev      = document.getElementById('lb-prev');
const lbNext      = document.getElementById('lb-next');
const lbCounter   = document.getElementById('lb-counter');
const lbGalleryBt = document.getElementById('lb-gallery-btn');
const lbVisitBt   = document.getElementById('lb-visit-btn');

let lbGallery = [];   // current card's image list
let lbIndex   = 0;    // current image index
let lbAlt     = '';

function renderLbImage() {
  if (!lbGallery.length) { lbImg.querySelector('img')?.remove(); lbCounter.textContent = ''; return; }
  // remove existing img only (keep nav buttons + counter)
  lbImg.querySelectorAll('img').forEach(n => n.remove());
  const img = document.createElement('img');
  img.src = lbGallery[lbIndex];
  img.alt = lbAlt;
  // insert before the first nav button so buttons stay on top
  lbImg.insertBefore(img, lbImg.firstChild);
  lbCounter.textContent = (lbIndex + 1) + ' / ' + lbGallery.length;
  const multi = lbGallery.length > 1;
  lbPrev.style.display = multi ? '' : 'none';
  lbNext.style.display = multi ? '' : 'none';
  lbCounter.style.display = multi ? '' : 'none';
  lbGalleryBt.style.display = multi ? '' : 'none';
}

function stepLb(dir) {
  if (!lbGallery.length) return;
  lbIndex = (lbIndex + dir + lbGallery.length) % lbGallery.length;
  renderLbImage();
}

portItems.forEach(item => {
  item.addEventListener('click', (e) => {
    // Intercept the anchor click so we open the lightbox instead of navigating
    e.preventDefault();

    const title = item.dataset.title || '';
    const desc  = item.dataset.desc  || '';
    const stack = item.dataset.stack || '';
    const coverImg = item.querySelector('img');
    lbAlt = coverImg?.alt || title;

    // Build gallery: explicit data-gallery wins, else use the cover image
    const galleryAttr = item.dataset.gallery;
    if (galleryAttr) {
      lbGallery = galleryAttr.split(',').map(s => s.trim()).filter(Boolean);
    } else if (coverImg) {
      lbGallery = [coverImg.getAttribute('src')];
    } else {
      lbGallery = [];
    }
    lbIndex = 0;

    lbTitle.textContent = title;
    lbDesc.textContent  = desc;
    lbStack.innerHTML   = stack.split('·').map(s =>
      `<span>${s.trim()}</span>`).join('');

    // Visit button: prefer explicit data-link, else fall back to href (when it's a real URL)
    const link = item.dataset.link || (item.getAttribute('href') !== '#' ? item.getAttribute('href') : '');
    const linkLabel = item.dataset.linkLabel || 'Visit Live Site';
    if (link) {
      lbVisitBt.style.display = '';
      lbVisitBt.href = link;
      lbVisitBt.target = '_blank';
      lbVisitBt.rel = 'noopener';
      lbVisitBt.innerHTML = '<span>↗</span> ' + linkLabel;
      lbVisitBt.classList.remove('lb-btn-disabled');
    } else if (item.dataset.linkLabel) {
      // No link but show a disabled badge (e.g. "App Coming Soon")
      lbVisitBt.style.display = '';
      lbVisitBt.removeAttribute('href');
      lbVisitBt.innerHTML = '<span>⏳</span> ' + linkLabel;
      lbVisitBt.classList.add('lb-btn-disabled');
    } else {
      lbVisitBt.style.display = 'none';
    }

    renderLbImage();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

lbPrev.addEventListener('click', e => { e.stopPropagation(); stepLb(-1); });
lbNext.addEventListener('click', e => { e.stopPropagation(); stepLb(1); });
lbGalleryBt.addEventListener('click', e => { e.stopPropagation(); stepLb(1); });

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  else if (e.key === 'ArrowRight') stepLb(1);
  else if (e.key === 'ArrowLeft')  stepLb(-1);
});

// â”€â”€â”€ PORT ITEM TILT â”€â”€â”€
portItems.forEach(item => {
  item.addEventListener('mousemove', e => {
    const rect = item.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    item.style.transform = `scale(1) perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });
  item.addEventListener('mouseleave', () => {
    item.style.transform = '';
  });
});

// â”€â”€â”€ TECH STACK SCROLL ANIMATION â”€â”€â”€
(function () {
  'use strict';

  const canvas  = document.getElementById('scroll-seq-canvas');
  if (!canvas) return;
  const ctx     = canvas.getContext('2d');
  const wrapper = document.getElementById('scroll-seq-wrapper');
  const bar     = document.getElementById('scroll-seq-bar');
  const overlay = document.getElementById('scroll-seq-overlay');
  const hint    = document.getElementById('seq-hint');
  if (!wrapper) return;

  const TECHS = [
    { name: 'Figma',      sym: 'Fg',  color: '#f24e1e', type: 'text' },
    { name: 'Adobe XD',   sym: 'Xd',  color: '#ff61f6', type: 'text' },
    { name: 'Illustrator',sym: 'Ai',  color: '#ff9a00', type: 'text' },
    { name: 'Photoshop',  sym: 'Ps',  color: '#31a8ff', type: 'text' },
    { name: 'HTML5',      sym: 'H5',  color: '#e44d26', type: 'text' },
    { name: 'CSS3',       sym: 'C3',  color: '#264de4', type: 'text' },
    { name: 'JavaScript', sym: 'JS',  color: '#f7df1e', type: 'text' },
    { name: 'jQuery',     sym: 'jQ',  color: '#0769ad', type: 'text' },
    { name: 'React',      sym: null,  color: '#61dafb', type: 'atom' },
    { name: 'Responsive', sym: 'RWD', color: '#b8ff3c', type: 'text' },
    { name: 'Sass',       sym: 'Ss',  color: '#cf649a', type: 'text' },
  ];

  let cw = 0, ch = 0, scrollProgress = 0, textShown = false;

  function resize() {
    cw = canvas.width  = window.innerWidth;
    ch = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function hexToRgba(hex, a) {
    return `rgba(${parseInt(hex.slice(1,3),16)},${parseInt(hex.slice(3,5),16)},${parseInt(hex.slice(5,7),16)},${a})`;
  }
  function easeInOut3(t) { return t<0.5 ? 4*t*t*t : 1-((-2*t+2)**3)/2; }
  function easeOut3(t)   { return 1-(1-t)**3; }
  function remap(v,a,b,c,d) { return c+Math.max(0,Math.min(1,(v-a)/(b-a)))*(d-c); }

  function hexPath(x, y, r) {
    ctx.beginPath();
    for (let i=0; i<6; i++) {
      const a = i/6*Math.PI*2 - Math.PI/6;
      i===0 ? ctx.moveTo(x+Math.cos(a)*r, y+Math.sin(a)*r)
            : ctx.lineTo(x+Math.cos(a)*r, y+Math.sin(a)*r);
    }
    ctx.closePath();
  }

  function drawAtom(R, color, t) {
    ctx.strokeStyle = color; ctx.lineWidth = 2;
    for (let i=0; i<3; i++) {
      ctx.save(); ctx.rotate(i*Math.PI/3 + t*0.4);
      ctx.beginPath(); ctx.ellipse(0,0, R*0.82, R*0.28, 0, 0, Math.PI*2); ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(0,0, R*0.13, 0, Math.PI*2); ctx.fill();
  }

  function drawNode(x, y, tech, sc, al, pulseOn, t) {
    if (al<0.01 || sc<0.01) return;
    ctx.save();
    ctx.globalAlpha = al;
    ctx.translate(x, y);
    ctx.scale(sc, sc);
    const R = Math.min(36, Math.min(cw,ch)*0.05);
    const col = tech.color;
    const pulse = pulseOn ? 1+Math.sin(t*2.5)*0.05 : 1;
    // Glow
    const grd = ctx.createRadialGradient(0,0,R*0.2, 0,0,R*2.8);
    grd.addColorStop(0, hexToRgba(col,0.22)); grd.addColorStop(0.5, hexToRgba(col,0.07)); grd.addColorStop(1, hexToRgba(col,0));
    ctx.fillStyle=grd; ctx.beginPath(); ctx.arc(0,0,R*2.8,0,Math.PI*2); ctx.fill();
    // Hex fill
    hexPath(0,0,R*pulse); ctx.fillStyle='rgba(3,3,8,0.93)'; ctx.fill();
    // Hex borders
    hexPath(0,0,R*pulse); ctx.strokeStyle=col; ctx.lineWidth=2; ctx.stroke();
    hexPath(0,0,R*pulse*0.70); ctx.strokeStyle=hexToRgba(col,0.22); ctx.lineWidth=1; ctx.stroke();
    // Icon
    if (tech.type==='atom') {
      drawAtom(R*0.58, col, t);
    } else {
      const sz = tech.sym.length>2 ? Math.floor(R*0.62) : Math.floor(R*0.92);
      ctx.fillStyle=col;
      ctx.font=`bold ${sz}px 'Bebas Neue', sans-serif`;
      ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText(tech.sym, 0, 0);
    }
    // Name label
    ctx.globalAlpha=al*0.88; ctx.fillStyle='rgba(240,237,230,0.82)';
    ctx.font=`${Math.max(7,Math.floor(R*0.25))}px 'Space Mono', monospace`;
    ctx.textAlign='center'; ctx.textBaseline='top';
    ctx.fillText(tech.name.toUpperCase(), 0, R+12);
    ctx.restore();
  }

  function drawConnections(positions, alpha) {
    if (alpha<0.01) return;
    const N=positions.length;
    for (let i=0; i<N; i++) {
      const a=positions[i], b=positions[(i+1)%N];
      const grd=ctx.createLinearGradient(a.x,a.y,b.x,b.y);
      grd.addColorStop(0, hexToRgba(TECHS[i].color, alpha*0.38));
      grd.addColorStop(1, hexToRgba(TECHS[(i+1)%N].color, alpha*0.38));
      ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
      ctx.strokeStyle=grd; ctx.lineWidth=1; ctx.stroke();
    }
  }

  function drawGrid(alpha) {
    if (alpha<0.01) return;
    ctx.save();
    ctx.globalAlpha=alpha*0.055; ctx.strokeStyle='#ff4d00'; ctx.lineWidth=1;
    const step=55;
    for (let x=step/2; x<cw; x+=step) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,ch); ctx.stroke(); }
    for (let y=step/2; y<ch; y+=step) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(cw,y); ctx.stroke(); }
    ctx.globalAlpha=alpha*0.02; ctx.strokeStyle='#00d4ff';
    for (let x=-ch; x<cw+ch; x+=step*2) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x+ch,ch); ctx.stroke(); }
    ctx.restore();
  }

  function drawOrbitRing(alpha, orbit) {
    if (alpha<0.01) return;
    ctx.save();
    ctx.setLineDash([5,11]); ctx.lineWidth=1;
    ctx.globalAlpha=alpha*0.22; ctx.strokeStyle='#ff4d00';
    ctx.beginPath(); ctx.arc(cw/2,ch/2,orbit,0,Math.PI*2); ctx.stroke();
    ctx.globalAlpha=alpha*0.1; ctx.strokeStyle='#00d4ff';
    ctx.beginPath(); ctx.arc(cw/2,ch/2,orbit*1.65,0,Math.PI*2); ctx.stroke();
    ctx.setLineDash([]); ctx.restore();
  }

  function drawCrosshair(alpha) {
    if (alpha<0.01) return;
    ctx.save(); ctx.globalAlpha=alpha;
    const cx=cw/2, cy=ch/2, L=22, bD=13, bL=8;
    ctx.strokeStyle='#ff4d00'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(cx-L,cy); ctx.lineTo(cx+L,cy); ctx.moveTo(cx,cy-L); ctx.lineTo(cx,cy+L); ctx.stroke();
    ctx.strokeStyle='#00d4ff'; ctx.lineWidth=2;
    [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([sx,sy]) => {
      const bx=cx+sx*bD, by=cy+sy*bD;
      ctx.beginPath(); ctx.moveTo(bx,by); ctx.lineTo(bx+sx*bL,by); ctx.moveTo(bx,by); ctx.lineTo(bx,by+sy*bL); ctx.stroke();
    });
    ctx.restore();
  }

  function drawWatermark(alpha) {
    if (alpha<0.01) return;
    ctx.save(); ctx.globalAlpha=alpha*0.035; ctx.fillStyle='#ffffff';
    ctx.font=`bold ${Math.min(cw*0.12,148)}px 'Bebas Neue', sans-serif`;
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText('TECH STACK', cw/2, ch/2); ctx.restore();
  }

  function draw() {
    const t = performance.now()*0.001;
    ctx.clearRect(0,0,cw,ch); ctx.fillStyle='#030308'; ctx.fillRect(0,0,cw,ch);
    const p=scrollProgress;
    const bgA    = remap(p,0,0.08,0,1)    * remap(p,0.90,1.0,1,0);
    const crossA = remap(p,0.07,0.22,0,1) * remap(p,0.82,0.95,1,0);
    const ringA  = remap(p,0.08,0.26,0,1) * remap(p,0.82,0.95,1,0);
    const connA  = remap(p,0.42,0.56,0,1) * remap(p,0.72,0.83,1,0);
    const waterA = remap(p,0.15,0.35,0,1) * remap(p,0.70,0.82,1,0);
    const N=TECHS.length, ORBIT=Math.min(cw*0.29,ch*0.32,215);
    const cx=cw/2, cy=ch/2, rot=t*0.09;

    drawGrid(bgA);
    const orbitPos = TECHS.map((_,i) => {
      const a=(i/N)*Math.PI*2 - Math.PI/2 + rot;
      return { x:cx+Math.cos(a)*ORBIT, y:cy+Math.sin(a)*ORBIT };
    });
    drawOrbitRing(ringA, ORBIT);
    drawCrosshair(crossA);
    drawWatermark(waterA);
    drawConnections(orbitPos, connA);

    TECHS.forEach((tech,i) => {
      const {x:ox, y:oy} = orbitPos[i];
      const angle = (i/N)*Math.PI*2 - Math.PI/2 + rot;
      const inStart=0.07+i*0.018, inEnd=inStart+0.14;
      const outStart=0.84+(N-1-i)*0.011, outEnd=outStart+0.09;
      let ix=cx, iy=cy, sc=0, al=0, pf=false;
      if (p>=inStart && p<inEnd) {
        const q=easeInOut3(remap(p,inStart,inEnd,0,1));
        ix=cx+(ox-cx)*q; iy=cy+(oy-cy)*q; sc=0.3+q*0.7; al=q;
      } else if (p>=inEnd && p<outStart) {
        ix=ox; iy=oy; sc=1; al=1; pf=true;
      } else if (p>=outStart && p<outEnd) {
        const q=easeOut3(remap(p,outStart,outEnd,0,1));
        const br=ORBIT*(1+q*1.9);
        ix=cx+Math.cos(angle)*br; iy=cy+Math.sin(angle)*br;
        sc=1+q*0.45; al=1-q;
      }
      drawNode(ix,iy,tech,sc,al,pf,t);
    });
    requestAnimationFrame(draw);
  }

  function onScroll() {
    scrollProgress = Math.max(0, Math.min(1, -wrapper.getBoundingClientRect().top / (wrapper.offsetHeight-window.innerHeight)));
    if (bar) bar.style.width = (scrollProgress*100)+'%';
    if (overlay) {
      if (scrollProgress>=0.14 && scrollProgress<0.62) {
        overlay.classList.remove('text-phase2'); overlay.classList.add('text-visible'); textShown=true;
      } else if (scrollProgress>=0.62 && scrollProgress<0.80) {
        if (textShown) { overlay.classList.add('text-phase2'); textShown=false; }
      } else {
        overlay.classList.remove('text-visible','text-phase2'); textShown=false;
      }
    }
    if (hint) { hint.classList.toggle('hidden', scrollProgress>0.04); }
  }

  window.addEventListener('scroll', onScroll, { passive:true });
  draw();
})();

// ─── PROJECTS LOTTIE SCROLL ANIMATION ───
(function () {
  const fixedEl  = document.getElementById('proj-lottie-fixed');
  const section  = document.getElementById('projects');
  const container = document.getElementById('proj-lottie-container');
  if (!fixedEl || !section || !container) return;

  /* lottie-web exposes window.lottie from cdnjs CDN */
  const lottieLib = window.lottie || window.Lottie;
  if (!lottieLib) {
    console.warn('[Lottie] lottie-web not loaded. Check <script> CDN in <head>.');
    return;
  }

  /* Local copy of animation data (no XHR → works on file:/// too) */
  const animData = (typeof SUN_ANIM_DATA !== 'undefined') ? SUN_ANIM_DATA : null;
  if (!animData) {
    console.warn('[Lottie] SUN_ANIM_DATA not found. Check js/sun-anim.js is loaded before common.js.');
    return;
  }

  let anim         = null;
  let totalFrames  = 0;
  let rafId        = null;
  let lastProgress = -1;
  let sectionActive = false;

  /* ── Load animation inline (no network request) ── */
  anim = lottieLib.loadAnimation({
    container:     container,
    renderer:      'canvas',
    loop:          false,
    autoplay:      false,
    animationData: animData,   // ← inline JSON object, zero XHR
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid meet',
      clearCanvas: true,
    },
  });

  anim.addEventListener('DOMLoaded', () => {
    totalFrames = anim.totalFrames;
    anim.goToAndStop(0, true);
    console.log('[Lottie] Loaded. Total frames:', totalFrames);
  });

  /* ── IntersectionObserver: show/hide fixed overlay ── */
  const observer = new IntersectionObserver(
    ([entry]) => {
      sectionActive = entry.isIntersecting;
      fixedEl.classList.toggle('lottie-active', sectionActive);
    },
    { threshold: 0, rootMargin: '0px' }
  );
  observer.observe(section);

  /* ── Scroll → frame ── */
  function updateFrame() {
    rafId = null;
    if (!totalFrames || !sectionActive) return;

    const rect     = section.getBoundingClientRect();
    const scrolled = -rect.top;
    const total    = Math.max(1, section.offsetHeight - window.innerHeight);
    const progress = Math.max(0, Math.min(1, scrolled / total));

    if (Math.abs(progress - lastProgress) < 0.001) return;
    lastProgress = progress;

    const frame = Math.min(totalFrames - 1, Math.floor(progress * totalFrames));
    anim.goToAndStop(frame, true);
  }

  function onScroll() {
    if (rafId) return;
    rafId = requestAnimationFrame(updateFrame);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();



