/* ==========================================================================
   JS Construction Sydney — Option 6 Interactive Display Homes Controller
   Precinct Filter + Inline Multi-Photo Galleries + Lightbox + Live Map + Checklist
   ========================================================================== */

(function () {
  'use strict';

  const DISPLAY_HOMES = [
    {
      id: 'box-hill',
      precinct: 'hills',
      precinctLabel: 'Hills District',
      venue: 'HomeWorld Box Hill',
      designName: 'The Horizon 45',
      bookValue: 'HomeWorld Box Hill — The Horizon 45',
      address: '44 Noah Street, Box Hill NSW 2765',
      mapQuery: '44 Noah Street, Box Hill NSW 2765',
      hours: 'Open 7 Days · 10:00am – 5:00pm',
      statusBadge: 'Open Today · 10am–5pm',
      parking: 'Dedicated HomeWorld visitor parking directly outside Lot 44.',
      summary: 'Our flagship grand double-storey display featuring a dramatic double-height entry void, sculptural timber staircase, chef\'s island with full butler\'s kitchen, and an expansive covered alfresco with outdoor kitchen.',
      highlights: [
        'Double-height architectural foyer & 3.0m ground ceilings',
        '60mm natural Taj Mahal quartzite island & concealed scullery',
        'Resort master suite with twin dressing rooms & freestanding bath'
      ],
      specs: [
        { val: '5', label: 'Beds' },
        { val: '5', label: 'Baths' },
        { val: '3', label: 'Cars' },
        { val: '45 sq', label: 'Total Size' }
      ],
      planUrl: 'home-design-detail.html?id=horizon-45',
      planBtnLabel: 'View Floorplan & 3D',
      photos: [
        { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Architectural Street Facade' },
        { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Stone Island & Butler\'s Kitchen' },
        { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Grand Open-Plan Living Void' },
        { src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Covered Alfresco & Pool Deck' }
      ]
    },
    {
      id: 'leppington',
      precinct: 'southwest',
      precinctLabel: 'South West Sydney',
      venue: 'HomeWorld Leppington',
      designName: 'The Family Dual 42',
      bookValue: 'HomeWorld Leppington — The Family Dual 42',
      address: '112 Heath Road, Leppington NSW 2179',
      mapQuery: '112 Heath Road, Leppington NSW 2179',
      hours: 'Open 7 Days · 10:00am – 5:00pm',
      statusBadge: 'Open Today · 10am–5pm',
      parking: 'On-site HomeWorld Leppington village parking, 2 mins off Camden Valley Way.',
      summary: 'Engineered for multi-generational Sydney families and dual-income investors. Experience a grand four-bedroom main residence seamlessly integrated with a completely private, self-contained two-bedroom granny flat under one cohesive architectural roofline.',
      highlights: [
        'Independent street-side entry & private courtyard for granny flat',
        'Acoustic party-wall separation exceeding NCC sound standards',
        'Dual metered utilities with seamless unified facade presence'
      ],
      specs: [
        { val: '6', label: 'Beds' },
        { val: '4', label: 'Baths' },
        { val: '2', label: 'Cars' },
        { val: '42 sq', label: 'Total Size' }
      ],
      planUrl: 'home-design-detail.html?id=family-dual-42',
      planBtnLabel: 'View Floorplan & 3D',
      photos: [
        { src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Unified Dual-Living Facade' },
        { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Sunlit Main Residence Pavilion' },
        { src: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Private Courtyard & Secondary Suite' },
        { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Designer Kitchen & Dining Hub' }
      ]
    },
    {
      id: 'marsden-park',
      precinct: 'northwest',
      precinctLabel: 'North West Growth Corridor',
      venue: 'HomeWorld Marsden Park',
      designName: 'The Bronte Corner 38',
      bookValue: 'HomeWorld Marsden Park — The Bronte Corner 38',
      address: '18 Ellison Street, Marsden Park NSW 2765',
      mapQuery: '18 Ellison Street, Marsden Park NSW 2765',
      hours: 'Open 7 Days · 10:00am – 5:00pm',
      statusBadge: 'Open Today · 10am–5pm',
      parking: 'Easy street frontage & village carpark access near Elara Boulevard.',
      summary: 'A sculptural wrap-around corner block residence celebrating natural daylight from two street frontages. Walk through the cantilevered upper balcony, bespoke fluted joinery, and effortless ground-floor guest accommodation.',
      highlights: [
        'Dual-street architectural glazing capturing northern light',
        'Ground-floor guest suite with private full ensuite bathroom',
        'Upstairs rumpus retreat & integrated architectural study nook'
      ],
      specs: [
        { val: '4', label: 'Beds' },
        { val: '3', label: 'Baths' },
        { val: '2', label: 'Cars' },
        { val: '38 sq', label: 'Total Size' }
      ],
      planUrl: 'home-design-detail.html?id=bronte-corner-38',
      planBtnLabel: 'View Floorplan & 3D',
      photos: [
        { src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Dual-Frontage Corner Elevation' },
        { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Skylit Living & Dining Gallery' },
        { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Twilight Architectural Lighting' },
        { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Fluted Timber Joinery Kitchen' }
      ]
    },
    {
      id: 'north-sydney',
      precinct: 'northshore',
      precinctLabel: 'Lower North Shore',
      venue: 'North Sydney Design Studio',
      designName: 'Selections & KDR Pavilion',
      bookValue: 'North Sydney Design Studio & Selections Pavilion',
      address: 'G.05, 25-29 Berry Street, North Sydney NSW 2060',
      mapQuery: '25-29 Berry Street, North Sydney NSW 2060',
      hours: 'Mon – Fri · 9:00am – 5:00pm (Sat by Appointment)',
      statusBadge: 'Private Studio · Mon–Sat',
      parking: '2-minute walk from Victoria Cross Metro & underground Berry St parking.',
      summary: 'Our flagship architectural headquarters and material curation lounge. Touch full-height natural stone slabs, brushed brass tapware, engineered European oak flooring, and walk through your custom residence in live 3D with our senior designers.',
      highlights: [
        'Curated library of 140+ architectural stone, timber & tile palettes',
        'Dedicated Knockdown Rebuild & sloping-block feasibility lounge',
        'Live interactive 3D walkthrough suite before council lodgement'
      ],
      specs: [
        { val: '140+', label: 'Finishes' },
        { val: '3D', label: 'Walkthrough' },
        { val: 'KDR', label: 'Specialists' },
        { val: '1:1', label: 'Consults' }
      ],
      planUrl: 'inclusions.html',
      planBtnLabel: 'Explore Inclusions',
      photos: [
        { src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Architectural Concept Gallery' },
        { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Interior Selections & Material Lounge' },
        { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'Stone & Bespoke Joinery Showcase' },
        { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&h=900&q=85', caption: 'North Shore Custom Residence Portfolio' }
      ]
    }
  ];

  document.addEventListener('DOMContentLoaded', () => {
    const listWrap = document.getElementById('dh-spotlight-list');
    const tabs = Array.from(document.querySelectorAll('.dh-tab'));
    const mapFrame = document.getElementById('dh-google-map');
    const mapBadge = document.getElementById('dh-map-badge');
    const mapTitle = document.getElementById('dh-map-title');
    const mapAddr = document.getElementById('dh-map-addr');
    const mapDir = document.getElementById('dh-map-directions');
    const mapSelectorList = document.getElementById('dh-map-selector-list');
    const bookSelect = document.getElementById('dh-book-location');

    // Lightbox elements
    const lightbox = document.getElementById('dh-lightbox');
    const lbImg = document.getElementById('dh-lb-img');
    const lbTitle = document.getElementById('dh-lb-title');
    const lbCaption = document.getElementById('dh-lb-caption');
    const lbClose = document.getElementById('dh-lb-close');
    const lbPrev = document.getElementById('dh-lb-prev');
    const lbNext = document.getElementById('dh-lb-next');

    const photoState = {};
    DISPLAY_HOMES.forEach(h => { photoState[h.id] = 0; });

    let activePrecinct = 'all';
    let activeMapId = DISPLAY_HOMES[0].id;
    let lbHome = null;
    let lbIdx = 0;

    function renderSpotlightList() {
      if (!listWrap) return;
      const filtered = activePrecinct === 'all'
        ? DISPLAY_HOMES
        : DISPLAY_HOMES.filter(h => h.precinct === activePrecinct);

      listWrap.innerHTML = filtered.map((home, idx) => {
        const curIdx = photoState[home.id] || 0;
        const curPhoto = home.photos[curIdx] || home.photos[0];
        const isReversed = idx % 2 === 1;

        return `
          <article class="dh-spotlight-card ${isReversed ? 'is-reversed' : ''}" data-dh-id="${home.id}">
            <div class="dh-media-col">
              <div class="dh-main-photo" data-open-lb="${home.id}">
                <img src="${curPhoto.src}" alt="${home.designName} — ${curPhoto.caption}" loading="lazy">
                <div class="dh-photo-overlay-top">
                  <span class="dh-status-pill"><span class="dh-live-dot"></span>${home.statusBadge}</span>
                  <span class="dh-photo-count">${curIdx + 1} / ${home.photos.length} Photos</span>
                </div>
                <button type="button" class="dh-photo-arrow prev" data-photo-step="-1" data-photo-home="${home.id}" aria-label="Previous photo">&#8249;</button>
                <button type="button" class="dh-photo-arrow next" data-photo-step="1" data-photo-home="${home.id}" aria-label="Next photo">&#8250;</button>
                <div class="dh-photo-caption-bar">
                  <span>${curPhoto.caption}</span>
                  <span class="dh-zoom-hint">Click to Expand &#x26F6;</span>
                </div>
              </div>
              <div class="dh-thumbs-row">
                ${home.photos.map((p, pIdx) => `
                  <button type="button" class="dh-thumb-btn ${pIdx === curIdx ? 'active' : ''}" data-thumb-home="${home.id}" data-thumb-idx="${pIdx}" aria-label="View ${p.caption}">
                    <img src="${p.src}" alt="${p.caption}" loading="lazy">
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="dh-info-col">
              <div class="dh-info-top">
                <span class="dh-precinct-badge">${home.precinctLabel}</span>
                <span class="dh-venue-tag">${home.venue}</span>
              </div>

              <h3 class="dh-card-title">${home.designName}</h3>
              <p class="dh-card-address">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>${home.address}</span>
              </p>
              <p class="dh-card-hours">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>${home.hours}</span>
              </p>

              <p class="dh-card-summary">${home.summary}</p>

              <ul class="dh-highlight-list">
                ${home.highlights.map(item => `<li>${item}</li>`).join('')}
              </ul>

              <div class="dh-specs-strip">
                ${home.specs.map(s => `
                  <div class="dh-spec-cell">
                    <strong>${s.val}</strong>
                    <span>${s.label}</span>
                  </div>
                `).join('')}
              </div>

              <div class="dh-card-actions">
                <button type="button" class="btn-makaan" data-book-location="${home.bookValue}">Book Private Tour</button>
                <a href="${home.planUrl}" class="btn-makaan btn-makaan-dark">${home.planBtnLabel}</a>
                <button type="button" class="dh-map-jump-btn" data-jump-map="${home.id}">View on Map</button>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    function updateMap(id) {
      const home = DISPLAY_HOMES.find(h => h.id === id) || DISPLAY_HOMES[0];
      activeMapId = home.id;
      const encoded = encodeURIComponent(home.mapQuery);
      if (mapFrame) mapFrame.src = `https://maps.google.com/maps?q=${encoded}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
      if (mapBadge) mapBadge.textContent = `${home.precinctLabel} · ${home.hours}`;
      if (mapTitle) mapTitle.textContent = `${home.venue} — ${home.designName}`;
      if (mapAddr) mapAddr.textContent = home.address;
      if (mapDir) mapDir.href = `https://www.google.com/maps/search/?api=1&query=${encoded}`;

      if (mapSelectorList) {
        mapSelectorList.innerHTML = DISPLAY_HOMES.map(h => `
          <div class="dh-map-item ${h.id === activeMapId ? 'active' : ''}" role="option" aria-selected="${h.id === activeMapId}" data-select-map="${h.id}" tabindex="0">
            <div class="dh-map-item-head">
              <span class="dh-map-item-precinct">${h.precinctLabel}</span>
              <span class="dh-map-item-hours">${h.statusBadge}</span>
            </div>
            <h4>${h.venue}</h4>
            <p class="dh-map-item-design">On Display: <strong>${h.designName}</strong></p>
            <p class="dh-map-item-addr">${h.address}</p>
            <p class="dh-map-item-park">${h.parking}</p>
            <div class="dh-map-item-links">
              <button type="button" class="dh-inline-book" data-book-location="${h.bookValue}">Book Visit Here &rarr;</button>
              <a href="${h.planUrl}">${h.planBtnLabel}</a>
            </div>
          </div>
        `).join('');
      }
    }

    function scrollToBooking(locValue) {
      if (bookSelect && locValue) {
        bookSelect.value = locValue;
      }
      document.getElementById('private-tour')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Lightbox helpers
    function openLightbox(homeId) {
      lbHome = DISPLAY_HOMES.find(h => h.id === homeId);
      if (!lbHome || !lightbox) return;
      lbIdx = photoState[homeId] || 0;
      renderLightbox();
      lightbox.showModal();
    }

    function renderLightbox() {
      if (!lbHome) return;
      const p = lbHome.photos[lbIdx];
      lbImg.src = p.src;
      lbImg.alt = `${lbHome.designName} — ${p.caption}`;
      lbTitle.textContent = `${lbHome.venue} · ${lbHome.designName}`;
      lbCaption.textContent = `${p.caption} (${lbIdx + 1} / ${lbHome.photos.length})`;
    }

    lbClose?.addEventListener('click', () => lightbox.close());
    lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
    lbPrev?.addEventListener('click', () => {
      if (!lbHome) return;
      lbIdx = (lbIdx - 1 + lbHome.photos.length) % lbHome.photos.length;
      renderLightbox();
    });
    lbNext?.addEventListener('click', () => {
      if (!lbHome) return;
      lbIdx = (lbIdx + 1) % lbHome.photos.length;
      renderLightbox();
    });

    // Precinct Tabs
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        activePrecinct = tab.getAttribute('data-precinct') || 'all';
        tabs.forEach(t => t.classList.toggle('active', t === tab));
        renderSpotlightList();
      });
    });

    // Smooth in-place photo update for a single card (no full-list DOM flash)
    function updateCardPhoto(id) {
      const home = DISPLAY_HOMES.find(h => h.id === id);
      const card = listWrap?.querySelector(`.dh-spotlight-card[data-dh-id="${id}"]`);
      if (!home || !card) return;
      const idx = photoState[id] || 0;
      const p = home.photos[idx] || home.photos[0];
      const mainImg = card.querySelector('.dh-main-photo img');
      const countEl = card.querySelector('.dh-photo-count');
      const captionEl = card.querySelector('.dh-photo-caption-bar > span:first-child');
      if (mainImg) {
        mainImg.src = p.src;
        mainImg.alt = `${home.designName} — ${p.caption}`;
      }
      if (countEl) countEl.textContent = `${idx + 1} / ${home.photos.length} Photos`;
      if (captionEl) captionEl.textContent = p.caption;
      card.querySelectorAll('.dh-thumb-btn').forEach((btn, i) => {
        btn.classList.toggle('active', i === idx);
      });
    }

    // Delegated Events on Spotlight List
    listWrap?.addEventListener('click', (e) => {
      const arrow = e.target.closest('[data-photo-step]');
      if (arrow) {
        e.stopPropagation();
        const id = arrow.getAttribute('data-photo-home');
        const step = Number(arrow.getAttribute('data-photo-step'));
        const home = DISPLAY_HOMES.find(h => h.id === id);
        if (!home) return;
        photoState[id] = (photoState[id] + step + home.photos.length) % home.photos.length;
        updateCardPhoto(id);
        return;
      }

      const thumb = e.target.closest('[data-thumb-idx]');
      if (thumb) {
        e.stopPropagation();
        const id = thumb.getAttribute('data-thumb-home');
        photoState[id] = Number(thumb.getAttribute('data-thumb-idx'));
        updateCardPhoto(id);
        return;
      }

      const openLb = e.target.closest('[data-open-lb]');
      if (openLb) {
        openLightbox(openLb.getAttribute('data-open-lb'));
        return;
      }

      const jumpMap = e.target.closest('[data-jump-map]');
      if (jumpMap) {
        updateMap(jumpMap.getAttribute('data-jump-map'));
        document.getElementById('precinct-map')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      const bookBtn = e.target.closest('[data-book-location]');
      if (bookBtn) {
        scrollToBooking(bookBtn.getAttribute('data-book-location'));
      }
    });

    // Delegated Events on Map List
    mapSelectorList?.addEventListener('click', (e) => {
      const bookBtn = e.target.closest('[data-book-location]');
      if (bookBtn) {
        e.stopPropagation();
        scrollToBooking(bookBtn.getAttribute('data-book-location'));
        return;
      }
      if (e.target.closest('a')) return;
      const item = e.target.closest('[data-select-map]');
      if (item) {
        updateMap(item.getAttribute('data-select-map'));
      }
    });

    // Interactive Walkthrough Checklist
    const checkInputs = Array.from(document.querySelectorAll('#dh-checklist-items input[type="checkbox"]'));
    const progressFill = document.getElementById('dh-check-progress');
    const progressCounter = document.getElementById('dh-check-counter');

    function syncChecklist() {
      const total = checkInputs.length;
      const done = checkInputs.filter(c => c.checked).length;
      if (progressFill) progressFill.style.width = `${(done / total) * 100}%`;
      if (progressCounter) progressCounter.textContent = `${done} / ${total} Ready`;
      checkInputs.forEach(c => c.closest('li')?.classList.toggle('is-checked', c.checked));
    }

    checkInputs.forEach(c => c.addEventListener('change', syncChecklist));
    document.getElementById('dh-print-checklist')?.addEventListener('click', () => window.print());

    // Boot
    renderSpotlightList();
    updateMap(DISPLAY_HOMES[0].id);
    syncChecklist();
  });
})();
