/* ==========================================================================
   JS Construction Sydney — Option 6 Home Design Detail Interactive Engine
   Facades, Floor Plans + Mirror Flip, Lightbox Gallery, Specialities, 3D Studio
   ========================================================================== */

(function () {
  'use strict';

  const SPEC_ICONS = {
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7v11M21 18v-5a2 2 0 0 0-2-2H3m18 7H3m4-7V9a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"/></svg>',
    bath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3Z"/><path d="M6 12V6a2 2 0 0 1 2-2h1"/><path d="M7 19v2m10-2v2"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 17h14M6 17l-1-5 2-4h10l2 4-1 5"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/></svg>',
    area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M3 9h18"/></svg>',
    lot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h16M4 14l4-4 4 4 8-8"/></svg>',
    living: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 8V5h10v3M5 17v3m14-3v3"/></svg>',
    void: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3l9 7v11H3V10l9-7z"/><path d="M9 21V12h6v9"/></svg>',
    kitchen: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M8 15h.01M12 15h.01M16 15h.01"/></svg>',
    suite: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 7v11M21 18v-5a2 2 0 0 0-2-2H3m18 7H3"/></svg>',
    prayer: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
    outdoor: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2"/></svg>',
    eco: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
  };

  document.addEventListener('DOMContentLoaded', () => {
    const catalog = window.JS_OPTION6_DESIGNS;
    if (!catalog) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('id') || 'mosman-42';
    const d = catalog[slug] || catalog['mosman-42'];

    // 1. Hydrate Header, Breadcrumb & Summary
    document.title = `${d.name} — Floor Plans, Gallery & 3D Views | JS Construction Sydney`;
    document.getElementById('d-crumb').textContent = d.name;
    document.getElementById('d-cat-badge').textContent = `${d.categoryLabel} · ${d.badge}`;
    document.getElementById('d-name').textContent = d.name;
    document.getElementById('d-overview').textContent = d.overview;
    document.getElementById('d-price').textContent = `${d.price} AUD`;
    const ddInput = document.getElementById('dd-design');
    if (ddInput) ddInput.value = `${d.name} (${d.categoryLabel} · ${d.price})`;

    // 2. 6-Spec Grid (Strictly Integer Beds & Baths)
    document.getElementById('d-specs-grid').innerHTML = `
      <div class="detail-spec-tile">${SPEC_ICONS.bed}<strong>${d.beds}</strong><span>Bedrooms</span></div>
      <div class="detail-spec-tile">${SPEC_ICONS.bath}<strong>${d.baths}</strong><span>Bathrooms</span></div>
      <div class="detail-spec-tile">${SPEC_ICONS.car}<strong>${d.cars}</strong><span>Garage</span></div>
      <div class="detail-spec-tile">${SPEC_ICONS.living}<strong>${d.living}</strong><span>Living</span></div>
      <div class="detail-spec-tile">${SPEC_ICONS.area}<strong>${d.sqm} m&sup2;</strong><span>${d.squares} Squares</span></div>
      <div class="detail-spec-tile">${SPEC_ICONS.lot}<strong>${d.minLot}</strong><span>Min Lot</span></div>
    `;

    // 3. Facade Switcher
    const mainFacadeImg = document.getElementById('d-facade-img');
    const mainFacadeLbl = document.getElementById('d-facade-label');
    const thumbsWrap = document.getElementById('d-facade-thumbs');

    function setFacade(index) {
      const f = d.facades[index];
      mainFacadeImg.src = f.img;
      mainFacadeImg.alt = `${d.name} - ${f.name} Facade`;
      mainFacadeLbl.textContent = `${f.name} Facade`;
      thumbsWrap.querySelectorAll('.facade-pick-btn').forEach((b, i) => b.classList.toggle('active', i === index));
    }

    thumbsWrap.innerHTML = d.facades.map((f, i) => `
      <button type="button" class="facade-pick-btn ${i === 0 ? 'active' : ''}" data-f-idx="${i}">
        <img src="${f.img}" alt="${f.name}">
        <span>${f.name}</span>
      </button>
    `).join('');

    thumbsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-f-idx]');
      if (btn) setFacade(Number(btn.getAttribute('data-f-idx')));
    });
    setFacade(0);

    // 4. Interactive Floor Plans (Ground / First + Mirror Flip + Dimensions)
    const btnFirst = document.getElementById('btn-first-floor');
    const svgGround = document.getElementById('svg-ground-plan');
    const svgFirst = document.getElementById('svg-first-plan');
    const bpTitle = document.getElementById('bp-level-title');
    const bpLotNote = document.getElementById('bp-lot-note');
    const roomsHeading = document.getElementById('d-rooms-heading');
    const roomsTbody = document.getElementById('d-rooms-tbody');
    const revList = document.getElementById('d-revisions-list');
    const bpCanvas = document.getElementById('blueprint-canvas');

    if (bpLotNote) bpLotNote.textContent = `Suits ${d.minLot} Sydney lots · Total Area ${d.sqm} m² (${d.squares} sq)`;
    if (!d.isDouble && btnFirst) btnFirst.style.display = 'none';

    function showFloor(level) {
      const isFirst = level === 'first' && d.isDouble;
      svgGround.style.display = isFirst ? 'none' : 'block';
      svgFirst.style.display = isFirst ? 'block' : 'none';
      bpTitle.textContent = isFirst ? `${d.name} — First Floor Layout` : `${d.name} — Ground Floor Layout`;
      roomsHeading.textContent = isFirst ? 'First Floor Room Dimensions' : 'Ground Floor Room Dimensions';
      const rows = isFirst ? d.roomsFirst : d.roomsGround;
      roomsTbody.innerHTML = rows.map(r => `<tr><td><strong>${r.name}</strong></td><td>${r.dim}</td></tr>`).join('');
      document.querySelectorAll('[data-level]').forEach(b => b.classList.toggle('active', b.getAttribute('data-level') === level));
    }

    document.querySelectorAll('[data-level]').forEach(btn => {
      btn.addEventListener('click', () => showFloor(btn.getAttribute('data-level')));
    });

    const mirrorBtn = document.getElementById('btn-mirror-plan');
    mirrorBtn?.addEventListener('click', () => {
      const isMirrored = bpCanvas.classList.toggle('mirrored');
      mirrorBtn.classList.toggle('active', isMirrored);
    });

    revList.innerHTML = d.revisions.map(text => `
      <li>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        <span>${text}</span>
      </li>
    `).join('');
    showFloor('ground');

    // 5. Photo Gallery + Category Filter + Fullscreen Lightbox
    const galGrid = document.getElementById('d-gallery-grid');
    const galFilters = document.getElementById('d-gallery-filters');
    const cats = ['All', ...new Set(d.gallery.map(g => g.cat))];
    let currentGallery = d.gallery;
    let lbIndex = 0;

    galFilters.innerHTML = cats.map((c, idx) => `
      <button type="button" class="suburb-chip ${idx === 0 ? 'active' : ''}" data-gcat="${c}">${c}</button>
    `).join('');

    function renderGallery(cat) {
      currentGallery = cat === 'All' ? d.gallery : d.gallery.filter(g => g.cat === cat);
      galGrid.innerHTML = currentGallery.map((g, idx) => `
        <figure class="gallery-photo-tile" data-lb-idx="${idx}">
          <img src="${g.img}" alt="${g.title}" loading="lazy">
          <figcaption class="gallery-photo-caption">
            <small>${g.cat}</small>
            <strong>${g.title}</strong>
          </figcaption>
        </figure>
      `).join('');
    }

    galFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gcat]');
      if (!btn) return;
      galFilters.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.getAttribute('data-gcat'));
    });

    const lightbox = document.getElementById('gallery-lightbox');
    const lbImg = document.getElementById('lb-img');
    const lbTitle = document.getElementById('lb-title');
    const lbCat = document.getElementById('lb-cat');

    function openLightbox(idx) {
      lbIndex = (idx + currentGallery.length) % currentGallery.length;
      const item = currentGallery[lbIndex];
      lbImg.src = item.img;
      lbTitle.textContent = `${d.name} — ${item.title}`;
      lbCat.textContent = item.cat;
      if (!lightbox.open) lightbox.showModal();
    }

    galGrid.addEventListener('click', (e) => {
      const tile = e.target.closest('[data-lb-idx]');
      if (tile) openLightbox(Number(tile.getAttribute('data-lb-idx')));
    });

    document.getElementById('lb-prev')?.addEventListener('click', () => openLightbox(lbIndex - 1));
    document.getElementById('lb-next')?.addEventListener('click', () => openLightbox(lbIndex + 1));
    document.getElementById('lb-close')?.addEventListener('click', () => lightbox.close());
    lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
    renderGallery('All');

    // 6. Architectural Specialities (6 Cards)
    document.getElementById('d-specialities-grid').innerHTML = d.specialities.map(sp => `
      <article class="speciality-card">
        <div class="speciality-icon-box">${SPEC_ICONS[sp.icon] || SPEC_ICONS.void}</div>
        <h3>${sp.title}</h3>
        <p>${sp.desc}</p>
      </article>
    `).join('');

    // 7. Interactive 3D Views Studio (Drag-to-Pan + Hotspots + Daylight/Evening)
    const roomTabs = document.getElementById('d-3d-room-tabs');
    const stageViewport = document.getElementById('stage3d-viewport');
    const panoLayer = document.getElementById('stage3d-pano-layer');
    const stageImg = document.getElementById('stage3d-img');
    const roomBadge = document.getElementById('stage3d-room-badge');
    const hotspotsWrap = document.getElementById('stage3d-hotspots');
    const hsTitle = document.getElementById('hotspot-title');
    const hsDesc = document.getElementById('hotspot-desc');
    const materialsWrap = document.getElementById('stage3d-materials');

    let panX = 0, panY = 0;

    function select3DRoom(index) {
      const v = d.views3d[index];
      stageImg.src = v.img;
      roomBadge.textContent = `3D View · ${v.room}`;
      panX = 0; panY = 0;
      panoLayer.style.transform = 'translate3d(0, 0, 0)';

      roomTabs.querySelectorAll('.room3d-btn').forEach((b, i) => b.classList.toggle('active', i === index));
      materialsWrap.innerHTML = v.materials.map(m => `<span class="material-chip">${m}</span>`).join('');

      hotspotsWrap.innerHTML = v.hotspots.map((h, i) => `
        <button type="button" class="hotspot-pin" style="left:${h.x}%; top:${h.y}%;" data-hs-idx="${i}" aria-label="${h.title}">+</button>
      `).join('');

      if (v.hotspots[0]) {
        hsTitle.textContent = v.hotspots[0].title;
        hsDesc.textContent = v.hotspots[0].detail;
      }

      hotspotsWrap.onclick = (e) => {
        const pin = e.target.closest('[data-hs-idx]');
        if (!pin) return;
        const h = v.hotspots[Number(pin.getAttribute('data-hs-idx'))];
        hsTitle.textContent = h.title;
        hsDesc.textContent = h.detail;
      };
    }

    roomTabs.innerHTML = d.views3d.map((v, i) => `
      <button type="button" class="room3d-btn ${i === 0 ? 'active' : ''}" data-r3d="${i}">${v.room}</button>
    `).join('');

    roomTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-r3d]');
      if (btn) select3DRoom(Number(btn.getAttribute('data-r3d')));
    });

    // Daylight / Evening Mode Toggle
    document.querySelectorAll('[data-light-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-light-mode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        stageViewport.classList.toggle('evening-mode', btn.getAttribute('data-light-mode') === 'evening');
      });
    });

    // Smooth Drag-to-Pan 3D Orbit Interaction
    let dragging = false, startX = 0, startY = 0;
    stageViewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.hotspot-pin')) return;
      dragging = true;
      startX = e.clientX - panX;
      startY = e.clientY - panY;
    });
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      panX = Math.max(-36, Math.min(36, (e.clientX - startX) * 0.45));
      panY = Math.max(-24, Math.min(24, (e.clientY - startY) * 0.45));
      panoLayer.style.transform = `translate3d(${panX}px, ${panY}px, 0)`;
    });
    window.addEventListener('pointerup', () => { dragging = false; });

    select3DRoom(0);

    // 8. Explore More Home Designs Strip
    const moreGrid = document.getElementById('d-more-designs');
    const siblings = Object.values(catalog).filter(item => item.id !== d.id).slice(0, 3);
    moreGrid.innerHTML = siblings.map(s => `
      <article class="makaan-home-card">
        <a href="home-design-detail.html?id=${encodeURIComponent(s.id)}">
          <img src="${s.facades[0].img}" alt="${s.name}" loading="lazy">
        </a>
        <div class="makaan-home-card-body">
          <span style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--primary-deep);">${s.categoryLabel} · ${s.price}</span>
          <h3 style="font-size:21px;margin:4px 0 6px;"><a href="home-design-detail.html?id=${encodeURIComponent(s.id)}">${s.name}</a></h3>
          <p style="font-size:14px;color:#555;">${s.tagline}</p>
          <div class="spec-row-4">
            <div><strong>${s.beds}</strong><span>Beds</span></div>
            <div><strong>${s.baths}</strong><span>Baths</span></div>
            <div><strong>${s.cars}</strong><span>Cars</span></div>
            <div><strong>${s.squares} sq</strong><span>Size</span></div>
          </div>
          <a href="home-design-detail.html?id=${encodeURIComponent(s.id)}" class="btn-makaan" style="margin-top:auto;">View Floor Plans &amp; 3D &rarr;</a>
        </div>
      </article>
    `).join('');

    // 9. Highlight Sticky Subnav on Scroll
    const subLinks = document.querySelectorAll('.detail-subnav-links a');
    const sections = ['overview', 'floor-plans', 'gallery', 'specialities', 'views-3d', 'request-design']
      .map(id => document.getElementById(id)).filter(Boolean);

    window.addEventListener('scroll', () => {
      let currentId = 'overview';
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 160) currentId = sec.id;
      });
      subLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`));
    }, { passive: true });
  });
})();
