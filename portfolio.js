/* ==========================================================================
   JS Construction Sydney — Option 6 Interactive Portfolio Controller
   Featured Gallery Switcher + Category Filter + Case Study Dialog Modal
   ========================================================================== */

(function () {
  'use strict';

  const PROJECTS = [
    {
      id: 'mosman-raglan',
      cat: 'kdr',
      catLabel: 'Knockdown Rebuild',
      suburb: 'Mosman NSW',
      title: 'Raglan Street Pavilion',
      refLabel: 'Raglan Street Pavilion (Mosman NSW)',
      edition: 'Sovereign Edition',
      duration: '11 Months',
      beds: 5,
      baths: 4,
      cars: 2,
      squares: '46 sq',
      summary: 'Split-level coastal knockdown rebuild with double-height living void, 60mm quartzite kitchen, and cantilevered pool alfresco.',
      challenge: 'A narrow 14.2m Lower North Shore knockdown block with a 1.8m rear fall, strict council solar-plane envelopes, and coastal wind exposure.',
      solution: 'Engineered a split-level suspended concrete slab stepping down into a 3.4m double-height living gallery, wrapped in thermally broken double glazing, 60mm Taj Mahal quartzite, and a cantilevered travertine pool terrace.',
      planUrl: 'home-design-detail.html?id=mosman-42',
      photos: [
        { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Twilight Architectural Facade & Natural Stone Entry' },
        { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&h=900&q=85', cap: '60mm Natural Quartzite Island & Integrated Miele Suite' },
        { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Double-Height Living Void & Shadowline Ceilings' },
        { src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Cantilevered Travertine Alfresco & Resort Pool' }
      ]
    },
    {
      id: 'box-hill-noah',
      cat: 'custom',
      catLabel: 'Custom Luxury',
      suburb: 'Box Hill NSW',
      title: 'Noah Street Showcase',
      refLabel: 'Noah Street Showcase (Box Hill NSW)',
      edition: 'Sovereign Edition',
      duration: '10 Months',
      beds: 5,
      baths: 5,
      cars: 3,
      squares: '45 sq',
      summary: 'Grand Hills District residence showcasing a sculptural oak staircase, five full ensuite bathrooms, and seamless indoor-outdoor flow.',
      challenge: 'Balancing five full bedroom suites, a home theatre, triple garage, and generous rear garden on a prominent corner-aspect estate lot.',
      solution: 'Positioned a double-height foyer along the northern boundary to flood both floors with natural light, paired with a concealed spice kitchen, linear ducted AC, and full outdoor stone BBQ pavilion.',
      planUrl: 'home-design-detail.html?id=horizon-45',
      photos: [
        { src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Resort Twilight Elevation & Pool Deck' },
        { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Grand Family Pavilion & Feature Fireplace' },
        { src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Master Day-Spa Ensuite with Brushed Brass Tapware' },
        { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Chef\'s Stone Island & Butler\'s Scullery' }
      ]
    },
    {
      id: 'leppington-heath',
      cat: 'dual',
      catLabel: 'House & Granny',
      suburb: 'Leppington NSW',
      title: 'Heath Road Dual Estate',
      refLabel: 'Heath Road Dual Estate (Leppington NSW)',
      edition: 'Atelier Edition',
      duration: '9 Months',
      beds: 6,
      baths: 4,
      cars: 2,
      squares: '42 sq',
      summary: 'Integrated 4-bedroom double-storey family residence paired with a private, acoustically isolated 2-bedroom granny flat under one roofline.',
      challenge: 'Creating two completely independent multi-generational living zones with separate entries and utilities while preserving a grand single-estate facade.',
      solution: 'Integrated a dedicated illuminated side walkway, fire-and-sound rated separating party wall, independent water/electricity sub-meters, and private courtyard screening under one unified architectural roof.',
      planUrl: 'home-design-detail.html?id=family-dual-42',
      photos: [
        { src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Unified Dual-Living Architectural Facade' },
        { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Sunlit Main Residence Pavilion' },
        { src: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Independent Granny Flat Wing & Courtyard' },
        { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&h=900&q=85', cap: '40mm Waterfall Stone Kitchen & Pantry' }
      ]
    },
    {
      id: 'marsden-ellison',
      cat: 'custom',
      catLabel: 'Custom Luxury',
      suburb: 'Marsden Park NSW',
      title: 'Ellison Corner Residence',
      refLabel: 'Ellison Corner Residence (Marsden Park NSW)',
      edition: 'Atelier Edition',
      duration: '9 Months',
      beds: 4,
      baths: 3,
      cars: 2,
      squares: '38 sq',
      summary: 'Sculptural corner-block architecture celebrating dual street frontages, cantilevered upper balconies, and skylit living spaces.',
      challenge: 'Turning dual corner setbacks into an architectural advantage without losing private backyard entertaining space.',
      solution: 'Wrapped articulated masonry and timber battens around both elevations, introducing a ground-floor guest suite with private ensuite and corner stacker doors opening straight to the covered alfresco.',
      planUrl: 'home-design-detail.html?id=bronte-corner-38',
      photos: [
        { src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Articulated Dual-Frontage Corner Facade' },
        { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Skylit Open-Plan Living & Dining Hub' },
        { src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Full-Height Porcelain Ensuite Sanctuary' },
        { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Fluted Timber Joinery & Smeg Appliance Suite' }
      ]
    },
    {
      id: 'mona-vale-coastal',
      cat: 'kdr',
      catLabel: 'Knockdown Rebuild',
      suburb: 'Mona Vale NSW',
      title: 'Mona Vale Coastal Rebuild',
      refLabel: 'Mona Vale Coastal Rebuild (Northern Beaches NSW)',
      edition: 'Sovereign Edition',
      duration: '12 Months',
      beds: 5,
      baths: 4,
      cars: 2,
      squares: '44 sq',
      summary: 'Breezy Northern Beaches sanctuary engineered with marine-grade glazing, natural limestone cladding, and resort-style outdoor living.',
      challenge: 'Replacing a dated 1970s cottage within a coastal salt-spray zone requiring corrosion-resistant detailing and cross-ventilation.',
      solution: 'Specified marine-grade thermally broken aluminium louver galleries, honed limestone piers, wide-plank European oak flooring, and an integrated poolside cabana with outdoor shower.',
      planUrl: 'home-design-detail.html?id=mosman-42',
      photos: [
        { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Sunlit Coastal Limestone & Timber Facade' },
        { src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Poolside Entertaining Cabana at Dusk' },
        { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Cross-Ventilated Coastal Living Gallery' },
        { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Bespoke Coastal Kitchen & Marble Island' }
      ]
    },
    {
      id: 'dural-acreage',
      cat: 'acreage',
      catLabel: 'Acreage & Sloping',
      suburb: 'Dural NSW',
      title: 'Old Northern Acreage Estate',
      refLabel: 'Old Northern Acreage Estate (Dural NSW)',
      edition: 'Sovereign Edition',
      duration: '12 Months',
      beds: 5,
      baths: 4,
      cars: 3,
      squares: '48 sq',
      summary: 'Expansive single-and-split pavilion acreage residence harmonising bushland views, BAL-29 compliance, and timeless stonework.',
      challenge: 'Designing across a gently sloping bushfire-prone semi-rural parcel (BAL-29) while framing uninterrupted treetop valley outlooks.',
      solution: 'Crafted a 26m-wide architectural pavilion with BAL-rated glazing, natural sandstone retaining walls, a 3-car workshop garage, sunken lounge fireplace, and wrap-around alfresco colonnade.',
      planUrl: 'home-design-detail.html?id=dural-acreage-46',
      photos: [
        { src: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Wide-Frontage Acreage Pavilion Elevation' },
        { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Illuminated Evening Arrival Court' },
        { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Sunken Lounge & Panoramic Glazing' },
        { src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&h=900&q=85', cap: 'Resort Master Bath Overlooking Bushland' }
      ]
    }
  ];

  document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('pf-exhibition-grid');
    const countLabel = document.getElementById('pf-count-label');
    const catTabs = Array.from(document.querySelectorAll('[data-pf-cat]'));
    const inspiredSelect = document.getElementById('pf-inspired-by');

    // Featured case study mini-gallery (Mosman)
    const featProject = PROJECTS[0];
    const featImg = document.getElementById('pf-feat-img');
    const featCap = document.getElementById('pf-feat-cap');
    const featThumbs = Array.from(document.querySelectorAll('[data-feat-idx]'));

    featThumbs.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-feat-idx')) || 0;
        const p = featProject.photos[idx] || featProject.photos[0];
        if (featImg) featImg.src = p.src;
        if (featCap) featCap.textContent = p.cap;
        featThumbs.forEach((b, i) => b.classList.toggle('active', i === idx));
      });
    });

    // Render exhibition grid
    let activeCat = 'all';

    function renderGrid() {
      if (!grid) return;
      const list = activeCat === 'all' ? PROJECTS : PROJECTS.filter(p => p.cat === activeCat);
      if (countLabel) {
        countLabel.textContent = `Showing ${list.length} completed project${list.length === 1 ? '' : 's'} across Greater Sydney`;
      }

      grid.innerHTML = list.map(p => `
        <article class="pf-card" data-pf-id="${p.id}">
          <div class="pf-card-media" data-open-case="${p.id}">
            <img src="${p.photos[0].src}" alt="${p.title} — ${p.suburb}" loading="lazy">
            <div class="pf-card-badges">
              <span class="pf-cat-pill">${p.catLabel}</span>
              <span class="pf-ed-pill">${p.edition}</span>
            </div>
            <div class="pf-card-hover-cta">Inspect Case Study (${p.photos.length} Photos) &nearr;</div>
          </div>

          <div class="pf-card-body">
            <div class="pf-card-sub">
              <span>${p.suburb}</span>
              <small>${p.duration} Build</small>
            </div>
            <h3>${p.title}</h3>
            <p>${p.summary}</p>

            <div class="spec-row-4">
              <div><strong>${p.beds}</strong><span>Beds</span></div>
              <div><strong>${p.baths}</strong><span>Baths</span></div>
              <div><strong>${p.cars}</strong><span>Cars</span></div>
              <div><strong>${p.squares}</strong><span>Area</span></div>
            </div>

            <div class="pf-card-actions">
              <button type="button" class="btn-makaan" data-open-case="${p.id}" style="flex: 1;">Inspect Case Study</button>
              <button type="button" class="dh-map-jump-btn" data-inspire-project="${p.refLabel}">Build Similar</button>
            </div>
          </div>
        </article>
      `).join('');
    }

    catTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        activeCat = tab.getAttribute('data-pf-cat') || 'all';
        catTabs.forEach(t => t.classList.toggle('active', t === tab));
        renderGrid();
      });
    });

    // Case Study Modal Logic
    const modal = document.getElementById('pf-case-modal');
    const mSuburb = document.getElementById('pf-modal-suburb');
    const mTitle = document.getElementById('pf-modal-title');
    const mImg = document.getElementById('pf-modal-img');
    const mCap = document.getElementById('pf-modal-cap');
    const mThumbs = document.getElementById('pf-modal-thumbs');
    const mMeta = document.getElementById('pf-modal-meta');
    const mSpecs = document.getElementById('pf-modal-specs');
    const mChallenge = document.getElementById('pf-modal-challenge');
    const mSolution = document.getElementById('pf-modal-solution');
    const mInspire = document.getElementById('pf-modal-inspire');
    const mPlanLink = document.getElementById('pf-modal-plan-link');

    let curProject = null;
    let curPhotoIdx = 0;

    function syncModalPhoto() {
      if (!curProject) return;
      const p = curProject.photos[curPhotoIdx] || curProject.photos[0];
      if (mImg) { mImg.src = p.src; mImg.alt = `${curProject.title} — ${p.cap}`; }
      if (mCap) mCap.textContent = `${p.cap} (${curPhotoIdx + 1} / ${curProject.photos.length})`;
      mThumbs?.querySelectorAll('.pf-m-thumb').forEach((btn, i) => {
        btn.classList.toggle('active', i === curPhotoIdx);
      });
    }

    function openCaseStudy(id) {
      curProject = PROJECTS.find(p => p.id === id);
      if (!curProject || !modal) return;
      curPhotoIdx = 0;

      if (mSuburb) mSuburb.textContent = `${curProject.suburb} · ${curProject.catLabel}`;
      if (mTitle) mTitle.textContent = curProject.title;
      if (mMeta) {
        mMeta.innerHTML = `<span>${curProject.edition}</span><span>Completed in ${curProject.duration}</span>`;
      }
      if (mSpecs) {
        mSpecs.innerHTML = `
          <div><strong>${curProject.beds}</strong><span>Beds</span></div>
          <div><strong>${curProject.baths}</strong><span>Baths</span></div>
          <div><strong>${curProject.cars}</strong><span>Cars</span></div>
          <div><strong>${curProject.squares}</strong><span>Size</span></div>
        `;
      }
      if (mChallenge) mChallenge.textContent = curProject.challenge;
      if (mSolution) mSolution.textContent = curProject.solution;
      if (mPlanLink) mPlanLink.href = curProject.planUrl;
      if (mInspire) mInspire.setAttribute('data-inspire-project', curProject.refLabel);

      if (mThumbs) {
        mThumbs.innerHTML = curProject.photos.map((p, idx) => `
          <button type="button" class="pf-m-thumb ${idx === 0 ? 'active' : ''}" data-m-thumb="${idx}">
            <img src="${p.src}" alt="${p.cap}">
          </button>
        `).join('');
      }

      syncModalPhoto();
      modal.showModal();
    }

    document.getElementById('pf-modal-close')?.addEventListener('click', () => modal?.close());
    modal?.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
    document.getElementById('pf-modal-prev')?.addEventListener('click', () => {
      if (!curProject) return;
      curPhotoIdx = (curPhotoIdx - 1 + curProject.photos.length) % curProject.photos.length;
      syncModalPhoto();
    });
    document.getElementById('pf-modal-next')?.addEventListener('click', () => {
      if (!curProject) return;
      curPhotoIdx = (curPhotoIdx + 1) % curProject.photos.length;
      syncModalPhoto();
    });
    mThumbs?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-m-thumb]');
      if (!btn) return;
      curPhotoIdx = Number(btn.getAttribute('data-m-thumb')) || 0;
      syncModalPhoto();
    });

    function jumpToCommission(refName) {
      if (modal?.open) modal.close();
      if (inspiredSelect && refName) {
        inspiredSelect.value = refName;
      }
      document.getElementById('commission-brief')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Delegated global clicks for case study modal & inspire button
    document.addEventListener('click', (e) => {
      const openTrigger = e.target.closest('[data-open-case]');
      if (openTrigger) {
        openCaseStudy(openTrigger.getAttribute('data-open-case'));
        return;
      }
      const inspireTrigger = e.target.closest('[data-inspire-project]');
      if (inspireTrigger) {
        jumpToCommission(inspireTrigger.getAttribute('data-inspire-project'));
      }
    });

    // Boot
    renderGrid();
  });
})();
