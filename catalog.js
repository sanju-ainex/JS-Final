/* ==========================================================================
   JS Construction Sydney — Option 6 Functional Home Design Catalog Engine
   Multi-Filter + Dual-Handle Sliders + URL Sync + Card Carousel + Size Switcher + Compare
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const catalogObj = window.JS_OPTION6_DESIGNS;
    const grid = document.getElementById('catalog-results-grid');
    if (!catalogObj || !grid) return;

    const ALL_DESIGNS = Object.values(catalogObj);

    // Filter Controls
    const selType = document.getElementById('f-house-type');
    const selFrontage = document.getElementById('f-frontage');
    const selBeds = document.getElementById('f-beds');
    const selBaths = document.getElementById('f-baths');
    const selFacades = document.getElementById('f-facades');
    const selSort = document.getElementById('f-sort');
    const resetBtn = document.getElementById('fit-reset-btn');

    const pMinEl = document.getElementById('price-min');
    const pMaxEl = document.getElementById('price-max');
    const pFill = document.getElementById('price-slider-fill');
    const pLabel = document.getElementById('price-range-label');

    const sqMinEl = document.getElementById('sq-min');
    const sqMaxEl = document.getElementById('sq-max');
    const sqFill = document.getElementById('sq-slider-fill');
    const sqLabel = document.getElementById('sq-range-label');

    const chipsWrap = document.getElementById('active-chips-wrap');
    const countText = document.getElementById('results-count-text');

    // Comparison Elements
    const compareDock = document.getElementById('compare-dock');
    const compareCount = document.getElementById('compare-count');
    const compareThumbs = document.getElementById('compare-dock-thumbs');
    const compareOpenBtn = document.getElementById('compare-open-btn');
    const compareClearBtn = document.getElementById('compare-clear-btn');
    const compareModal = document.getElementById('compare-modal');
    const compareCloseBtn = document.getElementById('compare-close-btn');
    const compareDiffOnly = document.getElementById('compare-diff-only');
    const compareTableWrap = document.getElementById('compare-table-container');

    // Per-Card State (selected facade index & selected size variant index)
    const cardState = {};
    ALL_DESIGNS.forEach(d => {
      cardState[d.id] = {
        facadeIdx: 0,
        variantIdx: d.variants ? d.variants.length - 1 : 0
      };
    });

    let compareIds = [];

    // --- URL Query Param Initialization (?houseType=Double%20Storey) ---
    const TYPE_MAP = {
      'single': 'Single Storey',
      'single storey': 'Single Storey',
      'double': 'Double Storey',
      'double storey': 'Double Storey',
      'corner': 'Corner Design',
      'corner design': 'Corner Design',
      'dual': 'House with Granny',
      'house with granny': 'House with Granny'
    };

    const params = new URLSearchParams(window.location.search);
    const urlHouseType = params.get('houseType');
    if (urlHouseType) {
      const normalized = TYPE_MAP[urlHouseType.trim().toLowerCase()];
      if (normalized) selType.value = normalized;
    }
    const urlFacades = params.get('facades');
    if (urlFacades && urlFacades.trim().toLowerCase() === 'multiple') {
      selFacades.value = 'multiple';
    }
    const urlFrontage = params.get('frontage');
    if (urlFrontage && selFrontage && Array.from(selFrontage.options).some(o => o.value === urlFrontage)) {
      selFrontage.value = urlFrontage;
    }
    const urlBeds = params.get('beds');
    if (urlBeds && selBeds && Array.from(selBeds.options).some(o => o.value === urlBeds)) {
      selBeds.value = urlBeds;
    }

    const heroPills = Array.from(document.querySelectorAll('.hd-hero-pill'));

    function syncHeroPills() {
      if (!heroPills.length) return;
      heroPills.forEach(pill => {
        const pType = pill.getAttribute('data-hero-type');
        const pFac = pill.getAttribute('data-hero-facades');
        const pAll = pill.getAttribute('data-hero-filter');
        let isActive = false;
        if (pType) {
          isActive = selType.value === pType;
        } else if (pFac) {
          isActive = selFacades.value === pFac && selType.value === 'all';
        } else if (pAll === 'all') {
          isActive = selType.value === 'all' && selFacades.value === 'all';
        }
        pill.classList.toggle('active', isActive);
      });
    }

    heroPills.forEach(pill => {
      pill.addEventListener('click', (e) => {
        e.preventDefault();
        const pType = pill.getAttribute('data-hero-type');
        const pFac = pill.getAttribute('data-hero-facades');
        if (pType) {
          selType.value = pType;
          selFacades.value = 'all';
        } else if (pFac) {
          selType.value = 'all';
          selFacades.value = pFac;
        } else {
          selType.value = 'all';
          selFacades.value = 'all';
        }
        applyAll();
        document.getElementById('floor-plans')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    function syncUrlParams() {
      const url = new URL(window.location.href);
      if (selType.value && selType.value !== 'all') {
        url.searchParams.set('houseType', selType.value);
      } else {
        url.searchParams.delete('houseType');
      }
      if (selFacades.value && selFacades.value !== 'all') {
        url.searchParams.set('facades', selFacades.value);
      } else {
        url.searchParams.delete('facades');
      }
      window.history.replaceState({}, '', url.toString());
    }

    // --- Dual Range Slider Visual Fill Helper ---
    function updateSliderVisual(minEl, maxEl, fillEl, labelEl, formatter) {
      let vMin = Number(minEl.value);
      let vMax = Number(maxEl.value);
      if (vMin > vMax) {
        const tmp = vMin; vMin = vMax; vMax = tmp;
      }
      const absMin = Number(minEl.min);
      const absMax = Number(minEl.max);
      const leftPct = ((vMin - absMin) / (absMax - absMin)) * 100;
      const rightPct = ((vMax - absMin) / (absMax - absMin)) * 100;
      fillEl.style.left = `${leftPct}%`;
      fillEl.style.width = `${Math.max(2, rightPct - leftPct)}%`;
      labelEl.textContent = `${formatter(vMin)} – ${formatter(vMax)}`;
      return [vMin, vMax];
    }

    function getActiveVariant(d) {
      const idx = cardState[d.id]?.variantIdx ?? 0;
      if (d.variants && d.variants[idx]) return d.variants[idx];
      return { label: `${d.squares} sq`, squares: d.squares, sqm: d.sqm, priceNum: d.priceNum, price: d.price };
    }

    // --- Render Active Filter Chips ---
    function renderChips(pMin, pMax, sqMin, sqMax) {
      const chips = [];
      if (selType.value !== 'all') chips.push({ key: 'type', text: `Home Type: ${selType.value}` });
      if (selFrontage.value !== 'all') chips.push({ key: 'frontage', text: `Frontage: Up to ${selFrontage.value}m` });
      if (selBeds.value !== 'all') chips.push({ key: 'beds', text: `Bedrooms: ${selBeds.value}+ Bed` });
      if (selBaths.value !== 'all') chips.push({ key: 'baths', text: `Bathrooms: ${selBaths.value}+ Bath` });
      if (selFacades.value !== 'all') chips.push({ key: 'facades', text: 'Facades: Multiple options' });
      if (pMin > Number(pMinEl.min) || pMax < Number(pMaxEl.max)) {
        chips.push({ key: 'price', text: `Price: $${(pMin/1000).toFixed(0)}k–$${(pMax/1000).toFixed(0)}k` });
      }
      if (sqMin > Number(sqMinEl.min) || sqMax < Number(sqMaxEl.max)) {
        chips.push({ key: 'sq', text: `Size: ${sqMin}–${sqMax} sq` });
      }

      if (!chips.length) {
        chipsWrap.innerHTML = '<span style="font-size:13px;color:#6b7280;">All home designs shown — use filters above to narrow your fit.</span>';
        return;
      }

      chipsWrap.innerHTML = chips.map(c => `
        <button type="button" class="active-chip" data-remove-chip="${c.key}">${c.text} <span>&times;</span></button>
      `).join('') + '<button type="button" class="clear-all-btn" id="chips-clear-all">Clear all</button>';

      chipsWrap.querySelectorAll('[data-remove-chip]').forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.getAttribute('data-remove-chip');
          if (k === 'type') selType.value = 'all';
          if (k === 'frontage') selFrontage.value = 'all';
          if (k === 'beds') selBeds.value = 'all';
          if (k === 'baths') selBaths.value = 'all';
          if (k === 'facades') selFacades.value = 'all';
          if (k === 'price') { pMinEl.value = pMinEl.min; pMaxEl.value = pMaxEl.max; }
          if (k === 'sq') { sqMinEl.value = sqMinEl.min; sqMaxEl.value = sqMaxEl.max; }
          applyAll();
        });
      });

      document.getElementById('chips-clear-all')?.addEventListener('click', resetAll);
    }

    function resetAll() {
      selType.value = 'all';
      selFrontage.value = 'all';
      selBeds.value = 'all';
      selBaths.value = 'all';
      selFacades.value = 'all';
      selSort.value = 'featured';
      pMinEl.value = pMinEl.min;
      pMaxEl.value = pMaxEl.max;
      sqMinEl.value = sqMinEl.min;
      sqMaxEl.value = sqMaxEl.max;
      applyAll();
    }

    // --- Main Filter & Render Loop ---
    function applyAll() {
      const [pMin, pMax] = updateSliderVisual(pMinEl, pMaxEl, pFill, pLabel, v => `$${v.toLocaleString()}`);
      const [sqMin, sqMax] = updateSliderVisual(sqMinEl, sqMaxEl, sqFill, sqLabel, v => `${v} sq`);

      syncUrlParams();
      syncHeroPills();
      renderChips(pMin, pMax, sqMin, sqMax);

      let list = ALL_DESIGNS.filter(d => {
        const v = getActiveVariant(d);
        if (selType.value !== 'all' && d.houseType !== selType.value) return false;
        if (selFrontage.value !== 'all' && d.frontageNum > Number(selFrontage.value)) return false;
        if (selBeds.value !== 'all' && d.beds < Number(selBeds.value)) return false;
        if (selBaths.value !== 'all' && d.baths < Number(selBaths.value)) return false;
        if (selFacades.value === 'multiple' && d.facades.length < 2) return false;
        if (v.priceNum < pMin || v.priceNum > pMax) return false;
        if (v.squares < sqMin || v.squares > sqMax) return false;
        return true;
      });

      if (selSort.value === 'price-asc') list.sort((a, b) => getActiveVariant(a).priceNum - getActiveVariant(b).priceNum);
      else if (selSort.value === 'price-desc') list.sort((a, b) => getActiveVariant(b).priceNum - getActiveVariant(a).priceNum);
      else if (selSort.value === 'sq-desc') list.sort((a, b) => getActiveVariant(b).squares - getActiveVariant(a).squares);

      countText.textContent = `Showing ${list.length} matching design${list.length === 1 ? '' : 's'}`;

      if (!list.length) {
        grid.innerHTML = `
          <div style="grid-column: 1 / -1; background: #ffffff; border: 1px solid var(--border-linen); border-radius: 8px; padding: 48px 24px; text-align: center;">
            <h3 style="font-size: 22px; margin-bottom: 8px;">No plans match all active filters</h3>
            <p style="font-size: 14.5px; color: #555; margin-bottom: 20px;">Try widening your price or square range, or ask our architects for a tailored custom plan.</p>
            <button type="button" class="btn-makaan" id="empty-reset-btn">Reset All Filters</button>
          </div>
        `;
        document.getElementById('empty-reset-btn')?.addEventListener('click', resetAll);
        return;
      }

      grid.innerHTML = list.map(d => {
        const st = cardState[d.id];
        const facade = d.facades[st.facadeIdx] || d.facades[0];
        const variant = getActiveVariant(d);
        const inCompare = compareIds.includes(d.id);

        return `
          <article class="makaan-home-card" data-card-id="${d.id}">
            <div class="card-carousel-wrap">
              <a href="home-design-detail.html?id=${encodeURIComponent(d.id)}">
                <img src="${facade.img}" alt="${d.name} - ${facade.name}" loading="lazy">
              </a>
              <button type="button" class="card-nav-btn prev" data-carousel-dir="-1" data-design-id="${d.id}" aria-label="Previous facade">&#8249;</button>
              <button type="button" class="card-nav-btn next" data-carousel-dir="1" data-design-id="${d.id}" aria-label="Next facade">&#8250;</button>
              <span class="card-facade-pill">${facade.name} (${st.facadeIdx + 1}/${d.facades.length})</span>
            </div>

            <div class="makaan-home-card-body">
              <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px;">
                <span style="font-size:11px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--primary-deep);">${d.houseType}</span>
                <strong style="font-size:16px;color:#141414;">${variant.price}</strong>
              </div>

              <h3 style="font-size:22px;margin:4px 0 4px;">
                <a href="home-design-detail.html?id=${encodeURIComponent(d.id)}">${d.name}</a>
              </h3>
              <p style="font-size:13.5px;color:#555;">${d.tagline}</p>

              <!-- Size Variant Switcher Pills (Makaan Signature) -->
              <div class="size-variant-row" role="group" aria-label="Choose floorplan size">
                ${(d.variants || []).map((vr, idx) => `
                  <button type="button" class="variant-pill ${idx === st.variantIdx ? 'active' : ''}" data-variant-id="${d.id}" data-variant-idx="${idx}">${vr.label}</button>
                `).join('')}
                <span style="margin-left:auto; font-size:12px; font-weight:700; color:#6b7280;">${variant.sqm} m&sup2;</span>
              </div>

              <div class="spec-row-4">
                <div><strong>${d.beds}</strong><span>Beds</span></div>
                <div><strong>${d.baths}</strong><span>Baths</span></div>
                <div><strong>${d.cars}</strong><span>Cars</span></div>
                <div><strong>${d.frontageNum}m+</strong><span>Frontage</span></div>
              </div>

              <div style="margin-top:auto; display:grid; grid-template-columns: 1fr auto; gap: 8px;">
                <a href="home-design-detail.html?id=${encodeURIComponent(d.id)}" class="btn-makaan">View Plan &rarr;</a>
                <a href="home-design-detail.html?id=${encodeURIComponent(d.id)}#views-3d" class="btn-makaan btn-makaan-dark" style="padding: 13px 14px;">3D</a>
              </div>

              <button type="button" class="compare-toggle-btn ${inCompare ? 'selected' : ''}" data-compare-toggle="${d.id}">
                ${inCompare ? '&#10003; Added to comparison' : '+ Add to comparison'}
              </button>
            </div>
          </article>
        `;
      }).join('');
    }

    // --- Delegated Card Actions (Facade Arrows, Variant Pills, Compare Toggle) ---
    grid.addEventListener('click', (e) => {
      const navBtn = e.target.closest('[data-carousel-dir]');
      if (navBtn) {
        const id = navBtn.getAttribute('data-design-id');
        const dir = Number(navBtn.getAttribute('data-carousel-dir'));
        const d = catalogObj[id];
        const total = d.facades.length;
        cardState[id].facadeIdx = (cardState[id].facadeIdx + dir + total) % total;
        applyAll();
        return;
      }

      const varBtn = e.target.closest('[data-variant-id]');
      if (varBtn) {
        const id = varBtn.getAttribute('data-variant-id');
        cardState[id].variantIdx = Number(varBtn.getAttribute('data-variant-idx'));
        applyAll();
        return;
      }

      const cmpBtn = e.target.closest('[data-compare-toggle]');
      if (cmpBtn) {
        toggleCompare(cmpBtn.getAttribute('data-compare-toggle'));
      }
    });

    // --- Side-by-Side Comparison Logic ---
    function toggleCompare(id) {
      const idx = compareIds.indexOf(id);
      if (idx >= 0) {
        compareIds.splice(idx, 1);
      } else {
        if (compareIds.length >= 3) {
          alert('You can compare up to 3 home designs side-by-side. Remove one to add another.');
          return;
        }
        compareIds.push(id);
      }
      updateCompareDock();
      applyAll();
    }

    function updateCompareDock() {
      compareCount.textContent = String(compareIds.length);
      compareDock.classList.toggle('visible', compareIds.length > 0);
      compareOpenBtn.disabled = compareIds.length < 2;
      compareOpenBtn.style.opacity = compareIds.length < 2 ? '0.6' : '1';
      compareOpenBtn.textContent = compareIds.length < 2 ? 'Select 1 more to compare' : `Compare ${compareIds.length} Designs`;

      compareThumbs.innerHTML = compareIds.map(id => {
        const d = catalogObj[id];
        return `
          <span class="compare-mini-pill">
            <img src="${d.facades[0].img}" alt="${d.name}">
            <span>${d.name}</span>
            <button type="button" data-remove-compare="${id}" aria-label="Remove ${d.name}">&times;</button>
          </span>
        `;
      }).join('');
    }

    compareThumbs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-compare]');
      if (btn) toggleCompare(btn.getAttribute('data-remove-compare'));
    });

    compareClearBtn.addEventListener('click', () => {
      compareIds = [];
      updateCompareDock();
      applyAll();
    });

    function renderComparisonTable() {
      const designs = compareIds.map(id => catalogObj[id]).filter(Boolean);
      const diffOnly = compareDiffOnly.checked;

      const rows = [
        { label: 'Home Type', vals: designs.map(d => d.houseType) },
        { label: 'Price Guide (AUD)', vals: designs.map(d => getActiveVariant(d).price) },
        { label: 'Selected Size', vals: designs.map(d => `${getActiveVariant(d).label} (${getActiveVariant(d).sqm} m²)`) },
        { label: 'Bedrooms', vals: designs.map(d => `${d.beds} Bedrooms`) },
        { label: 'Bathrooms', vals: designs.map(d => `${d.baths} Bathrooms`) },
        { label: 'Garage', vals: designs.map(d => `${d.cars} Cars`) },
        { label: 'Living Areas', vals: designs.map(d => `${d.living} Living Zones`) },
        { label: 'Minimum Lot', vals: designs.map(d => d.minLot) },
        { label: 'Facade Options', vals: designs.map(d => d.facades.map(f => f.name).join(', ')) },
        { label: 'Key Specialities', vals: designs.map(d => d.specialities.slice(0, 3).map(s => s.title).join(' · ')) }
      ];

      const bodyHtml = rows.map(r => {
        const allSame = r.vals.every(v => v === r.vals[0]);
        if (diffOnly && allSame) return '';
        return `
          <tr class="${allSame ? '' : 'row-diff'}">
            <th>${r.label}</th>
            ${r.vals.map(v => `<td>${v}</td>`).join('')}
          </tr>
        `;
      }).join('');

      compareTableWrap.innerHTML = `
        <table class="compare-spec-table">
          <thead>
            <tr>
              <th>Specification</th>
              ${designs.map(d => `
                <th>
                  <img src="${d.facades[0].img}" alt="${d.name}" style="width:100%;height:125px;object-fit:cover;border-radius:6px;margin-bottom:10px;">
                  <div style="font-size:17px;font-weight:800;color:#141414;">${d.name}</div>
                  <div style="font-size:12px;color:var(--primary-deep);margin:2px 0 10px;">${getActiveVariant(d).price}</div>
                  <a href="home-design-detail.html?id=${encodeURIComponent(d.id)}" class="btn-makaan" style="padding:7px 12px;font-size:12px;width:100%;">View Floor Plans &amp; 3D</a>
                </th>
              `).join('')}
            </tr>
          </thead>
          <tbody>${bodyHtml}</tbody>
        </table>
      `;
    }

    compareOpenBtn.addEventListener('click', () => {
      if (compareIds.length < 2) return;
      renderComparisonTable();
      compareModal.showModal();
    });

    compareDiffOnly.addEventListener('change', renderComparisonTable);
    compareCloseBtn.addEventListener('click', () => compareModal.close());
    compareModal.addEventListener('click', (e) => { if (e.target === compareModal) compareModal.close(); });

    // Bind Filter Listeners
    [selType, selFrontage, selBeds, selBaths, selFacades, selSort].forEach(el => {
      el?.addEventListener('change', applyAll);
    });
    [pMinEl, pMaxEl, sqMinEl, sqMaxEl].forEach(el => {
      el?.addEventListener('input', applyAll);
    });
    resetBtn.addEventListener('click', resetAll);

    // Boot
    applyAll();
    updateCompareDock();
  });
})();
