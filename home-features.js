/* ==========================================================================
   JS Construction Sydney — Option 6 Homepage Functional Modules (1–7)
   Quick Finder + Tabbed Popular Plans + Facade Gallery + Packages + Search
   ========================================================================== */

(function () {
  'use strict';

  const FACADE_STYLES = {
    contemporary: {
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1500&h=920&q=85',
      badge: 'Facade Style 01 · Most Requested',
      title: 'Contemporary Pavilion',
      desc: 'Clean cantilevered planes, warm timber battens, full-height architectural glazing, and statement concrete piers designed for strong Sydney street presence.',
      specs: [
        { k: 'Primary Palette', v: 'Render, Charcoal Cladding & Spotted Gum Timber' },
        { k: 'Glazing Profile', v: 'Floor-to-Ceiling Black Aluminium Sliders' },
        { k: 'Ideal Frontage', v: '12.5m – 18m+ Metropolitan Lots' },
        { k: 'Available Editions', v: 'Essential · Atelier · Sovereign' }
      ],
      ctaUrl: 'home-design.html?houseType=Double+Storey#floor-plans'
    },
    coastal: {
      img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1500&h=920&q=85',
      badge: 'Facade Style 02 · Northern Beaches & North Shore',
      title: 'Coastal Limestone',
      desc: 'Sun-washed architectural stone piers, breezy timber louvers, pale rendered masonry, and resort balconies engineered for coastal light and cross-ventilation.',
      specs: [
        { k: 'Primary Palette', v: 'Honed Limestone, Warm White Render & Oak' },
        { k: 'Glazing Profile', v: 'Marine-Grade Thermally Broken Louvers' },
        { k: 'Ideal Frontage', v: '14m – 22m Coastal & Sloping Blocks' },
        { k: 'Available Editions', v: 'Atelier · Sovereign' }
      ],
      ctaUrl: 'home-design.html?facades=multiple#floor-plans'
    },
    minimalist: {
      img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1500&h=920&q=85',
      badge: 'Facade Style 03 · Architectural Box',
      title: 'Modern Minimalist',
      desc: 'Sculptural geometric forms, recessed shadowline balconies, architectural twilight uplighting, and seamless indoor-outdoor pool pavilions.',
      specs: [
        { k: 'Primary Palette', v: 'Off-Form Concrete, Dark Bronze & Travertine' },
        { k: 'Glazing Profile', v: 'Frameless Corner Stackers & Entry Void' },
        { k: 'Ideal Frontage', v: '15m+ Prestige & Knockdown Rebuild Lots' },
        { k: 'Available Editions', v: 'Sovereign Edition Signature' }
      ],
      ctaUrl: 'home-design-detail.html?id=horizon-45'
    },
    corner: {
      img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1500&h=920&q=85',
      badge: 'Facade Style 04 · Dual-Street Elevation',
      title: 'Articulated Corner & Dual Living',
      desc: 'Dual-frontage architectural wrapping that transforms corner blocks and House & Granny Flat builds into unified, high-value Sydney landmarks.',
      specs: [
        { k: 'Primary Palette', v: 'Textured Brick, Fluted Cladding & Dark Metal' },
        { k: 'Glazing Profile', v: 'Wrap-Around Corner Windows & Private Entries' },
        { k: 'Ideal Frontage', v: '15m+ Corner & Dual-Occupancy Parcels' },
        { k: 'Available Editions', v: 'Essential · Atelier · Sovereign' }
      ],
      ctaUrl: 'home-design.html?houseType=Corner+Design#floor-plans'
    }
  };

  const EXTRA_SEARCH_ITEMS = [
    { group: 'Display Homes', title: 'HomeWorld Box Hill — The Horizon 45', meta: '44 Noah St, Box Hill · Open 7 Days 10am–5pm', url: 'display-home.html' },
    { group: 'Display Homes', title: 'HomeWorld Leppington — The Family Dual 42', meta: '112 Heath Rd, Leppington · Open 7 Days 10am–5pm', url: 'display-home.html' },
    { group: 'Display Homes', title: 'HomeWorld Marsden Park — The Bronte Corner 38', meta: '18 Ellison St, Marsden Park · Open 7 Days 10am–5pm', url: 'display-home.html' },
    { group: 'Display Homes', title: 'North Sydney Design Studio & Selections Pavilion', meta: 'G.05, 25-29 Berry St, North Sydney · 3D Studio', url: 'display-home.html' },
    { group: 'Pages & Tools', title: 'Architectural Inclusions — Essential, Atelier & Sovereign', meta: 'Compare 24 room-by-room specifications', url: 'inclusions.html' },
    { group: 'Pages & Tools', title: 'House & Granny Flat Builders Sydney', meta: 'CDC vs DA guide & live rental yield estimator', url: 'house-and-granny-flat.html' },
    { group: 'Pages & Tools', title: 'The JS Master-Build Process & Timeline Estimator', meta: '5 build phases & 6 HIA construction milestones', url: 'build-process.html' },
    { group: 'Pages & Tools', title: 'Completed Residences Portfolio', meta: 'Mosman, Box Hill, Leppington, Dural & Mona Vale', url: 'portfolio.html' }
  ];

  document.addEventListener('DOMContentLoaded', () => {
    const designsObj = window.JS_OPTION6_DESIGNS || {};
    const designsList = Object.values(designsObj);
    const packagesList = window.JS_PACKAGES_DATA || [];
    const blogList = window.JS_BLOG_ARTICLES || [];

    // ======================================================================
    // MODULE 2: Quick Home Finder Bar (Live Count + Deep-Link Redirect)
    // ======================================================================
    const qfType = document.getElementById('qf-type');
    const qfFrontage = document.getElementById('qf-frontage');
    const qfBeds = document.getElementById('qf-beds');
    const qfCount = document.getElementById('qf-match-count');
    const qfForm = document.getElementById('qf-finder-form');

    function updateQuickFinderCount() {
      if (!qfCount || !designsList.length) return;
      const t = qfType?.value || 'all';
      const f = qfFrontage?.value || 'all';
      const b = qfBeds?.value || 'all';
      const matched = designsList.filter(d => {
        if (t !== 'all' && d.houseType !== t) return false;
        if (f !== 'all' && d.frontageNum > Number(f)) return false;
        if (b !== 'all' && d.beds < Number(b)) return false;
        return true;
      });
      qfCount.textContent = `${matched.length} matching plan${matched.length === 1 ? '' : 's'}`;
    }

    [qfType, qfFrontage, qfBeds].forEach(el => el?.addEventListener('change', updateQuickFinderCount));
    updateQuickFinderCount();

    qfForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const params = new URLSearchParams();
      if (qfType?.value && qfType.value !== 'all') params.set('houseType', qfType.value);
      if (qfFrontage?.value && qfFrontage.value !== 'all') params.set('frontage', qfFrontage.value);
      if (qfBeds?.value && qfBeds.value !== 'all') params.set('beds', qfBeds.value);
      const qs = params.toString();
      window.location.href = `home-design.html${qs ? '?' + qs : ''}#floor-plans`;
    });

    // ======================================================================
    // MODULE 1: Popular Home Designs — Sculptural Architectural Arch Portals
    // ======================================================================
    const archGrid = document.getElementById('hf-pop-arch');
    const popTabs = Array.from(document.querySelectorAll('[data-pop-type]'));

    const facadeIdxMap = {};
    designsList.forEach(d => { facadeIdxMap[d.id] = 0; });
    let activePopType = 'all';

    function renderArchPortals() {
      if (!archGrid || !designsList.length) return;
      const list = activePopType === 'all'
        ? designsList.slice(0, 6)
        : designsList.filter(d => d.houseType === activePopType);

      archGrid.innerHTML = list.map(d => {
        const idx = facadeIdxMap[d.id] || 0;
        const fac = d.facades[idx] || d.facades[0];
        return `
          <article class="pop-arch-card" data-arch-id="${d.id}">
            <div class="pop-arch-portal">
              <img src="${fac.img}" alt="${d.name} — ${fac.name}" loading="lazy">
              <div class="pop-arch-ring" aria-hidden="true"></div>
              <span class="pop-arch-price">${d.price}</span>
              <button type="button" class="card-nav-btn prev" data-arch-step="-1" data-arch-target="${d.id}" aria-label="Previous facade">&#8249;</button>
              <button type="button" class="card-nav-btn next" data-arch-step="1" data-arch-target="${d.id}" aria-label="Next facade">&#8250;</button>
              <div class="pop-arch-drawer">
                <div class="pop-arch-specs">
                  <span><strong>${d.beds}</strong> Beds</span>
                  <span><strong>${d.baths}</strong> Baths</span>
                  <span><strong>${d.cars}</strong> Cars</span>
                  <span><strong>${d.squares}</strong> sq</span>
                </div>
                <div class="pop-arch-btns">
                  <a href="home-design-detail.html?id=${encodeURIComponent(d.id)}" class="btn-makaan" style="flex:1;padding:10px 14px;font-size:12px;">Floorplan &rarr;</a>
                  <a href="home-design-detail.html?id=${encodeURIComponent(d.id)}#views-3d" class="btn-makaan btn-makaan-dark" style="padding:10px 12px;font-size:12px;">3D</a>
                </div>
              </div>
            </div>
            <div class="pop-arch-caption">
              <small>${d.houseType} · ${fac.name}</small>
              <h3><a href="home-design-detail.html?id=${encodeURIComponent(d.id)}">${d.name}</a></h3>
            </div>
          </article>
        `;
      }).join('');
    }

    popTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        activePopType = tab.getAttribute('data-pop-type') || 'all';
        popTabs.forEach(t => t.classList.toggle('active', t === tab));
        renderArchPortals();
      });
    });

    archGrid?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-arch-step]');
      if (!btn) return;
      const id = btn.getAttribute('data-arch-target');
      const step = Number(btn.getAttribute('data-arch-step'));
      const d = designsObj[id];
      if (!d) return;
      facadeIdxMap[id] = (facadeIdxMap[id] + step + d.facades.length) % d.facades.length;
      const card = archGrid.querySelector(`[data-arch-id="${id}"]`);
      const fac = d.facades[facadeIdxMap[id]];
      const img = card?.querySelector('.pop-arch-portal img');
      const cap = card?.querySelector('.pop-arch-caption small');
      if (img) { img.src = fac.img; img.alt = `${d.name} — ${fac.name}`; }
      if (cap) cap.textContent = `${d.houseType} · ${fac.name}`;
    });

    renderArchPortals();

    // ======================================================================
    // MODULE 3: Interactive Facade Style Gallery Switcher
    // ======================================================================
    const facTabs = Array.from(document.querySelectorAll('[data-facade-style]'));
    const facImg = document.getElementById('hf-fac-img');
    const facBadge = document.getElementById('hf-fac-badge');
    const facTitle = document.getElementById('hf-fac-title');
    const facDesc = document.getElementById('hf-fac-desc');
    const facSpecs = document.getElementById('hf-fac-specs');
    const facCta = document.getElementById('hf-fac-cta');

    function renderFacadeStyle(key) {
      const s = FACADE_STYLES[key] || FACADE_STYLES.contemporary;
      if (facImg) { facImg.src = s.img; facImg.alt = s.title; }
      if (facBadge) facBadge.textContent = s.badge;
      if (facTitle) facTitle.textContent = s.title;
      if (facDesc) facDesc.textContent = s.desc;
      if (facCta) facCta.href = s.ctaUrl;
      if (facSpecs) {
        facSpecs.innerHTML = s.specs.map(item => `
          <div class="inc-mat-card">
            <small>${item.k}</small>
            <strong>${item.v}</strong>
          </div>
        `).join('');
      }
    }

    facTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        facTabs.forEach(t => t.classList.toggle('active', t === tab));
        renderFacadeStyle(tab.getAttribute('data-facade-style'));
      });
    });
    renderFacadeStyle('contemporary');

    // ======================================================================
    // MODULE 4: Completed Local Projects — Expanding Architectural Accordion
    // ======================================================================
    const projAccTrack = document.getElementById('hf-projects-accordion');
    const COMPLETED_PROJECTS = [
      {
        suburb: 'Mosman NSW',
        type: 'Knockdown Rebuild',
        edition: 'Sovereign Edition',
        title: 'Raglan Street Pavilion',
        note: 'Split-level North Shore coastal rebuild with 3.4m living void, 60mm quartzite kitchen & travertine pool terrace.',
        beds: 5, baths: 4, cars: 2, sq: '46 sq',
        img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&h=920&q=85'
      },
      {
        suburb: 'Box Hill NSW',
        type: 'Custom Luxury',
        edition: 'Sovereign Edition',
        title: 'Noah Street Showcase',
        note: 'Grand Hills District residence showcasing a sculptural oak staircase, five full ensuites & outdoor stone BBQ pavilion.',
        beds: 5, baths: 5, cars: 3, sq: '45 sq',
        img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&h=920&q=85'
      },
      {
        suburb: 'Leppington NSW',
        type: 'House & Granny',
        edition: 'Atelier Edition',
        title: 'Heath Road Dual Estate',
        note: 'Integrated 4-bedroom double-storey home paired with an acoustically isolated 2-bedroom granny flat under one roof.',
        beds: 6, baths: 4, cars: 2, sq: '42 sq',
        img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&h=920&q=85'
      },
      {
        suburb: 'Marsden Park NSW',
        type: 'Corner Design',
        edition: 'Atelier Edition',
        title: 'Ellison Corner Residence',
        note: 'Sculptural dual-street elevation with cantilevered balcony, ground-floor guest suite & corner stacker glazing.',
        beds: 4, baths: 3, cars: 2, sq: '38 sq',
        img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&h=920&q=85'
      },
      {
        suburb: 'Mona Vale NSW',
        type: 'Coastal Rebuild',
        edition: 'Sovereign Edition',
        title: 'Coastal Limestone Rebuild',
        note: 'Northern Beaches sanctuary engineered with honed limestone piers, marine-grade louvers & poolside cabana.',
        beds: 5, baths: 4, cars: 2, sq: '44 sq',
        img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&h=920&q=85'
      },
      {
        suburb: 'Dural NSW',
        type: 'Acreage Estate',
        edition: 'Sovereign Edition',
        title: 'Old Northern Acreage',
        note: 'Expansive 26m-wide bushland pavilion with BAL-29 glazing, sandstone retaining walls & sunken lounge fireplace.',
        beds: 5, baths: 4, cars: 3, sq: '48 sq',
        img: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&h=920&q=85'
      }
    ];

    if (projAccTrack) {
      let activeProj = 0;

      projAccTrack.innerHTML = COMPLETED_PROJECTS.map((p, i) => `
        <article class="proj-acc-panel ${i === 0 ? 'is-open' : ''}" data-proj-idx="${i}">
          <img src="${p.img}" alt="${p.title} — ${p.suburb}" loading="lazy">
          <div class="proj-acc-scrim"></div>

          <div class="proj-acc-top-pills">
            <span class="pf-cat-pill">${p.suburb} · ${p.type}</span>
            <span class="pf-ed-pill">${p.edition}</span>
          </div>

          <div class="proj-acc-collapsed">
            <span class="pop-acc-num">0${i + 1}</span>
            <div class="proj-acc-vert-wrap">
              <strong class="pop-acc-vert">${p.suburb}</strong>
            </div>
          </div>

          <div class="proj-acc-expanded">
            <small class="proj-acc-kicker">${p.suburb} · Completed Handover</small>
            <h3>${p.title}</h3>
            <p>${p.note}</p>
            <div class="proj-acc-bottom">
              <div class="proj-acc-specs">
                <span><strong>${p.beds}</strong> Beds</span>
                <span><strong>${p.baths}</strong> Baths</span>
                <span><strong>${p.cars}</strong> Cars</span>
                <span><strong>${p.sq}</strong></span>
              </div>
              <a href="portfolio.html" class="btn-makaan" style="padding: 11px 20px; font-size: 12.5px;">Inspect Case Study &rarr;</a>
            </div>
          </div>
        </article>
      `).join('');

      const panels = Array.from(projAccTrack.querySelectorAll('.proj-acc-panel'));
      const setActiveProj = (idx) => {
        activeProj = (idx + panels.length) % panels.length;
        panels.forEach((p, i) => p.classList.toggle('is-open', i === activeProj));
      };

      projAccTrack.addEventListener('mouseover', (e) => {
        const p = e.target.closest('[data-proj-idx]');
        if (!p) return;
        const idx = Number(p.getAttribute('data-proj-idx'));
        if (idx !== activeProj) setActiveProj(idx);
      });

      projAccTrack.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const p = e.target.closest('[data-proj-idx]');
        if (p) setActiveProj(Number(p.getAttribute('data-proj-idx')));
      });

      document.getElementById('proj-acc-prev')?.addEventListener('click', () => setActiveProj(activeProj - 1));
      document.getElementById('proj-acc-next')?.addEventListener('click', () => setActiveProj(activeProj + 1));
    }

    // ======================================================================
    // MODULE 7: Global Unified Quick Search Modal (Designs, Packages, Blog, Displays)
    // ======================================================================
    const searchModal = document.getElementById('global-search-modal');
    const searchInput = document.getElementById('gs-input');
    const searchResults = document.getElementById('gs-results');
    const searchTriggers = document.querySelectorAll('[data-open-search]');

    const SEARCH_INDEX = [
      ...designsList.map(d => ({
        group: 'Home Designs',
        title: d.name,
        meta: `${d.houseType} · ${d.beds} Bed · ${d.baths} Bath · ${d.squares} sq · ${d.price}`,
        url: `home-design-detail.html?id=${encodeURIComponent(d.id)}`
      })),
      ...packagesList.map(p => ({
        group: 'Home & Land Packages',
        title: p.lotTitle,
        meta: `${p.suburb} · ${p.price} · ${p.landSqm}m² · ${p.status}`,
        url: `home-and-land-detail.html?id=${encodeURIComponent(p.id)}`
      })),
      ...blogList.map(b => ({
        group: 'Architectural Journal',
        title: b.title,
        meta: `${b.catLabel} · ${b.readTime}`,
        url: `blog-detail.html?id=${encodeURIComponent(b.id)}`
      })),
      ...EXTRA_SEARCH_ITEMS
    ];

    function renderSearch(q) {
      if (!searchResults) return;
      const needle = (q || '').trim().toLowerCase();
      const hits = needle
        ? SEARCH_INDEX.filter(item => `${item.title} ${item.meta} ${item.group}`.toLowerCase().includes(needle)).slice(0, 10)
        : SEARCH_INDEX.slice(0, 8);

      if (!hits.length) {
        searchResults.innerHTML = `<div class="gs-empty">No matches for &ldquo;${q}&rdquo;. Try searching &ldquo;Mosman&rdquo;, &ldquo;Box Hill&rdquo;, &ldquo;Dual&rdquo;, or &ldquo;CDC&rdquo;.</div>`;
        return;
      }

      searchResults.innerHTML = hits.map(item => `
        <a href="${item.url}" class="gs-hit">
          <div>
            <small>${item.group}</small>
            <strong>${item.title}</strong>
            <span>${item.meta}</span>
          </div>
          <span class="gs-arrow">&rarr;</span>
        </a>
      `).join('');
    }

    function openSearch() {
      if (!searchModal) return;
      searchModal.showModal();
      renderSearch(searchInput?.value || '');
      setTimeout(() => searchInput?.focus(), 40);
    }

    searchTriggers.forEach(btn => btn.addEventListener('click', openSearch));
    document.getElementById('gs-close')?.addEventListener('click', () => searchModal?.close());
    searchModal?.addEventListener('click', (e) => { if (e.target === searchModal) searchModal.close(); });
    searchInput?.addEventListener('input', () => renderSearch(searchInput.value));

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      }
    });
  });
})();
