/* ==========================================================================
   JS Construction Sydney — Option 6 Home & Land Package Detail Controller
   Loads package by ?id= + Interactive Gallery + Estate Map + Related Packages
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const packages = window.JS_PACKAGES_DATA || [];
    if (!packages.length) return;

    const params = new URLSearchParams(window.location.search);
    const reqId = params.get('id');
    const pkg = packages.find(p => p.id === reqId) || packages[0];

    document.title = `${pkg.lotTitle} (${pkg.price}) | JS Construction Sydney`;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText('hld-crumb-suburb', pkg.suburb);
    setText('hld-title', pkg.lotTitle);
    setText('hld-estate-line', `${pkg.estate} · ${pkg.regionLabel} · ${pkg.houseType}`);
    setText('hld-edition-pill', pkg.edition);
    setText('hld-summary', pkg.summary);
    setText('hld-price', pkg.price);
    setText('hld-stamp-note', pkg.stampNote);
    setText('hld-land-price', pkg.landPrice);
    setText('hld-build-price', pkg.buildPrice);
    setText('hld-bridge-title', `Inspect ${pkg.designName} Floorplans & 3D`);

    const statusPill = document.getElementById('hld-status-pill');
    if (statusPill) {
      statusPill.innerHTML = `${pkg.registered ? '<span class="dh-live-dot"></span>' : ''}${pkg.status}`;
      statusPill.classList.toggle('is-live', pkg.registered);
    }

    const designLink = document.getElementById('hld-design-link');
    if (designLink) designLink.href = pkg.designUrl;

    // Gallery
    const mainImg = document.getElementById('hld-main-img');
    const capEl = document.getElementById('hld-caption');
    const countEl = document.getElementById('hld-photo-count');
    const thumbsWrap = document.getElementById('hld-thumbs');
    let curIdx = 0;

    function syncGallery() {
      const p = pkg.photos[curIdx] || pkg.photos[0];
      if (mainImg) { mainImg.src = p.src; mainImg.alt = `${pkg.lotTitle} — ${p.cap}`; }
      if (capEl) capEl.textContent = p.cap;
      if (countEl) countEl.textContent = `${curIdx + 1} / ${pkg.photos.length} Photos`;
      thumbsWrap?.querySelectorAll('.hld-thumb').forEach((b, i) => b.classList.toggle('active', i === curIdx));
    }

    if (thumbsWrap) {
      thumbsWrap.innerHTML = pkg.photos.map((p, i) => `
        <button type="button" class="hld-thumb ${i === 0 ? 'active' : ''}" data-g-idx="${i}">
          <img src="${p.src}" alt="${p.cap}">
        </button>
      `).join('');
      thumbsWrap.addEventListener('click', (e) => {
        const b = e.target.closest('[data-g-idx]');
        if (!b) return;
        curIdx = Number(b.getAttribute('data-g-idx')) || 0;
        syncGallery();
      });
    }

    document.getElementById('hld-prev')?.addEventListener('click', () => {
      curIdx = (curIdx - 1 + pkg.photos.length) % pkg.photos.length;
      syncGallery();
    });
    document.getElementById('hld-next')?.addEventListener('click', () => {
      curIdx = (curIdx + 1) % pkg.photos.length;
      syncGallery();
    });
    syncGallery();

    // Land profile grid
    const landGrid = document.getElementById('hld-land-grid');
    if (landGrid) {
      const cells = [
        { k: 'Land Size', v: `${pkg.landSqm} m²` },
        { k: 'Lot Dimensions', v: pkg.dimensions },
        { k: 'Registration', v: pkg.status },
        { k: 'Solar Aspect', v: pkg.aspect },
        { k: 'Home Area', v: `${pkg.squares} sq (${pkg.houseType})` },
        { k: 'Inclusion Tier', v: pkg.edition }
      ];
      landGrid.innerHTML = cells.map(c => `
        <div class="hld-land-cell">
          <small>${c.k}</small>
          <strong>${c.v}</strong>
        </div>
      `).join('');
    }

    // Sidebar specs
    const sideSpecs = document.getElementById('hld-side-specs');
    if (sideSpecs) {
      sideSpecs.innerHTML = `
        <div><strong>${pkg.beds}</strong><span>Beds</span></div>
        <div><strong>${pkg.baths}</strong><span>Baths</span></div>
        <div><strong>${pkg.cars}</strong><span>Cars</span></div>
        <div><strong>${pkg.landSqm}m&sup2;</strong><span>Land</span></div>
      `;
    }

    // Turnkey inclusions list
    const incList = document.getElementById('hld-inclusions-list');
    if (incList) {
      incList.innerHTML = pkg.turnkeyItems.map(item => `<li>${item}</li>`).join('');
    }

    // Nearby amenities
    const nearGrid = document.getElementById('hld-nearby-grid');
    if (nearGrid) {
      nearGrid.innerHTML = pkg.nearby.map(n => `
        <div class="hld-near-item">
          <strong>${n.place}</strong>
          <span>${n.dist}</span>
        </div>
      `).join('');
    }

    // Embedded Google Map
    const mapFrame = document.getElementById('hld-map-iframe');
    if (mapFrame) {
      mapFrame.src = `https://maps.google.com/maps?q=${encodeURIComponent(pkg.mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
    }

    // Similar packages (3 others)
    const relGrid = document.getElementById('hld-related-grid');
    if (relGrid) {
      const others = packages.filter(p => p.id !== pkg.id).slice(0, 3);
      relGrid.innerHTML = others.map(p => `
        <article class="hl-card">
          <a href="home-and-land-detail.html?id=${encodeURIComponent(p.id)}" class="hl-card-media">
            <img src="${p.photos[0].src}" alt="${p.lotTitle}" loading="lazy">
            <div class="hl-card-top-badges">
              <span class="hl-status-pill ${p.registered ? 'is-live' : ''}">
                ${p.registered ? '<span class="dh-live-dot"></span>' : ''}${p.status}
              </span>
              <span class="pf-ed-pill">${p.edition}</span>
            </div>
            <div class="hl-price-ribbon">
              <small>Fixed Turnkey Price</small>
              <strong>${p.price}</strong>
            </div>
          </a>
          <div class="hl-card-body">
            <div class="hl-card-loc">
              <span>${p.regionLabel}</span>
              <small>${p.suburb}</small>
            </div>
            <h3><a href="home-and-land-detail.html?id=${encodeURIComponent(p.id)}">${p.lotTitle}</a></h3>
            <div class="spec-row-4" style="margin-top: 12px;">
              <div><strong>${p.beds}</strong><span>Beds</span></div>
              <div><strong>${p.baths}</strong><span>Baths</span></div>
              <div><strong>${p.cars}</strong><span>Cars</span></div>
              <div><strong>${p.landSqm}m&sup2;</strong><span>Land</span></div>
            </div>
            <div class="hl-card-actions">
              <a href="home-and-land-detail.html?id=${encodeURIComponent(p.id)}" class="btn-makaan" style="width: 100%;">Inspect Package &rarr;</a>
            </div>
          </div>
        </article>
      `).join('');
    }
  });
})();
