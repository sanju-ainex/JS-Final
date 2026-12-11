/* ==========================================================================
   JS Construction Sydney — Option 6 Interactive Controller
   Exact Makaan Builders Experience: Hero Swiper, Land Finder Map, Forms
   ========================================================================== */

(function () {
  'use strict';

  function showToast(msg) {
    let el = document.getElementById('m6-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'm6-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 4200);
  }

  // Mobile Drawer
  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('mobile-drawer-close');
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('mobile-drawer-overlay');

    const close = () => {
      drawer?.classList.remove('open');
      overlay?.classList.remove('open');
      document.body.style.overflow = '';
    };

    btn?.addEventListener('click', () => {
      drawer?.classList.add('open');
      overlay?.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
    closeBtn?.addEventListener('click', close);
    overlay?.addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  // Hero 3-Slide Swiper
  function initHeroSwiper() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    if (slides.length < 2) return;

    let idx = 0;
    let timer = null;

    function go(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === idx));
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    }

    function auto() {
      clearInterval(timer);
      timer = setInterval(() => go(idx + 1), 6200);
    }

    dots.forEach((d, i) => d.addEventListener('click', () => { go(i); auto(); }));
    auto();
  }

  // Interactive Sydney Land Finder Map
  function initLandFinder() {
    const input = document.getElementById('land-location-input');
    const searchBtn = document.getElementById('land-next-btn');
    const chips = document.querySelectorAll('[data-suburb-chip]');
    const titleOut = document.getElementById('map-selected-suburb');
    const detailOut = document.getElementById('map-selected-detail');

    const SUBURBS = {
      'Box Hill': 'Hills District · 450m²–600m² registered lots · HomeWorld Display nearby',
      'Rouse Hill': 'North West Growth Corridor · Metro precinct · Custom & Dual-Living ready',
      'Mosman': 'Lower North Shore · Specialist Knockdown Rebuild & Sloping Block Precinct',
      'Leppington': 'South West Sydney · 350m²–500m² lots · House & Granny Flat hotspot',
      'Oran Park': 'Macarthur Region · Family master-planned estates · Single & Double Storey',
      'Kellyville': 'Hills District · Established KDR & acreage-edge blocks · 15m+ frontages',
      'St Ives': 'Upper North Shore · Large tree-lined KDR blocks · Luxury 40–50 sq homes'
    };

    function selectSuburb(name) {
      if (input) input.value = name;
      if (titleOut) titleOut.textContent = `${name}, NSW (50km Radius Active)`;
      if (detailOut) {
        detailOut.textContent = SUBURBS[name] || `Exploring custom build & site suitability around ${name}, NSW. Ask our team for current availability.`;
      }
      chips.forEach(c => c.classList.toggle('active', c.getAttribute('data-suburb-chip') === name));
    }

    chips.forEach(chip => {
      chip.addEventListener('click', () => selectSuburb(chip.getAttribute('data-suburb-chip')));
    });

    searchBtn?.addEventListener('click', () => {
      const val = (input?.value || '').trim() || 'Box Hill';
      selectSuburb(val);
      showToast(`Land search area updated to ${val} (50km radius).`);
    });
  }

  // Scroll Reveal
  function initReveals() {
    const nodes = document.querySelectorAll('[data-animate]');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(n => n.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    nodes.forEach(n => io.observe(n));
  }

  // Forms
  function initForms() {
    document.querySelectorAll('form[data-makaan-form]').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast(form.getAttribute('data-msg') || 'Thank you! Your request has been sent to JS Construction Sydney.');
        form.reset();
      });
    });
  }

  // Home Design Category Filter on home-design.html
  function initDesignFilter() {
    const buttons = document.querySelectorAll('[data-m6-filter]');
    const cards = document.querySelectorAll('[data-m6-cat]');
    if (!buttons.length || !cards.length) return;

    function apply(cat) {
      buttons.forEach(b => b.classList.toggle('active', b.getAttribute('data-m6-filter') === cat));
      cards.forEach(card => {
        const c = card.getAttribute('data-m6-cat');
        card.style.display = (cat === 'all' || c === cat) ? 'flex' : 'none';
      });
    }

    buttons.forEach(btn => btn.addEventListener('click', () => apply(btn.getAttribute('data-m6-filter'))));

    const param = new URLSearchParams(window.location.search).get('houseType');
    if (param) apply(param);
  }

  // Minimal Architectural Diamond & Magnetic Ring Custom Cursor
  function initCustomCursor() {
    const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    document.body.classList.add('has-custom-cursor');

    const dot = document.createElement('div');
    dot.className = 'arch-cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'arch-cursor-ring';
    document.body.appendChild(ring);
    document.body.appendChild(dot);

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let visible = false;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) rotate(45deg)`;
      const inModal = Boolean(document.querySelector('dialog[open]'));
      ring.classList.toggle('is-text', inModal);
      dot.classList.toggle('is-text', inModal);
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        visible = true;
        dot.classList.add('visible');
        ring.classList.add('visible');
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      visible = false;
      dot.classList.remove('visible');
      ring.classList.remove('visible');
    });

    document.addEventListener('mousedown', () => ring.classList.add('is-down'));
    document.addEventListener('mouseup', () => ring.classList.remove('is-down'));

    // Context-aware hover detection via event delegation (buttons/icons take priority over cards)
    document.addEventListener('mouseover', (e) => {
      const target = e.target;
      const inModal = Boolean(document.querySelector('dialog[open]')) || Boolean(target.closest('dialog'));
      const isText = target.closest('input:not([type="checkbox"]):not([type="range"]), textarea, select');
      const interactive = target.closest('a, button, .suburb-chip, .planning-link, .hd-hero-pill, .variant-pill, .card-nav-btn, .compare-toggle-btn, .why-icon-circle, .pillar-icon-box, svg');
      const card = target.closest('.collection-card, .makaan-home-card, .hero-visual-col, .bento-photo-card');

      ring.classList.toggle('is-text', Boolean(isText) || inModal);
      dot.classList.toggle('is-text', Boolean(isText) || inModal);

      if (interactive && !isText) {
        ring.classList.add('is-hover');
        dot.classList.add('is-hover');
        ring.classList.remove('is-view');
        dot.classList.remove('is-view');
      } else if (card && !isText) {
        ring.classList.add('is-view');
        dot.classList.add('is-view');
        ring.classList.remove('is-hover');
        dot.classList.remove('is-hover');
      } else {
        ring.classList.remove('is-hover', 'is-view');
        dot.classList.remove('is-hover', 'is-view');
      }
    }, { passive: true });

    function tick() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // Fixed Warm-Bronze Glass Header Scroll State
  function initGlassHeader() {
    const hdr = document.querySelector('.desktop-header');
    if (!hdr) return;
    // On detail page where top starts with white/subnav, keep richer glass from top
    if (document.querySelector('.detail-subnav')) {
      hdr.classList.add('solid-glass');
    }
    const onScroll = () => {
      hdr.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initGlassHeader();
    initMobileMenu();
    initHeroSwiper();
    initLandFinder();
    initReveals();
    initForms();
    initDesignFilter();
    initCustomCursor();
  });
})();
