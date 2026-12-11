/* ==========================================================================
   JS Construction Sydney — Option 6 Home & Land Packages Listing Controller
   Region + Style + Registration Filter + Sort -> Direct Links to Detail Page
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const packages = window.JS_PACKAGES_DATA || [];
    const grid = document.getElementById('hl-packages-grid');
    const countLabel = document.getElementById('hl-count-label');
    const selRegion = document.getElementById('hl-region');
    const selType = document.getElementById('hl-type');
    const selStatus = document.getElementById('hl-status');
    const selSort = document.getElementById('hl-sort');
    const resetBtn = document.getElementById('hl-reset-btn');

    if (!packages.length || !grid) return;

    function render() {
      let list = packages.filter(p => {
        if (selRegion?.value !== 'all' && p.region !== selRegion.value) return false;
        if (selType?.value !== 'all' && p.houseType !== selType.value) return false;
        if (selStatus?.value === 'registered' && !p.registered) return false;
        return true;
      });

      if (selSort?.value === 'price-asc') list.sort((a, b) => a.priceNum - b.priceNum);
      else if (selSort?.value === 'price-desc') list.sort((a, b) => b.priceNum - a.priceNum);
      else if (selSort?.value === 'land-desc') list.sort((a, b) => b.landSqm - a.landSqm);

      if (countLabel) {
        countLabel.textContent = `Showing ${list.length} turnkey Home & Land package${list.length === 1 ? '' : 's'}`;
      }

      if (!list.length) {
        grid.innerHTML = `
          <div style="grid-column: 1 / -1; background: #ffffff; border: 1px solid #e7e0d3; border-radius: 12px; padding: 48px 24px; text-align: center;">
            <h3 style="font-family: 'Plus Jakarta Sans', 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 24px; color: #16171c; margin-bottom: 8px;">No packages match these filters</h3>
            <p style="font-size: 14.5px; color: #555962; margin-bottom: 20px;">Try widening your region or ask our land desk for off-market Sydney allocations.</p>
            <button type="button" id="hl-empty-reset" class="btn-makaan">Reset Filters</button>
          </div>
        `;
        document.getElementById('hl-empty-reset')?.addEventListener('click', resetAll);
        return;
      }

      grid.innerHTML = list.map(p => `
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
            <p class="hl-card-desc">${p.summary}</p>

            <div class="hl-split-bar">
              <span>Land: <strong>${p.landPrice}</strong></span>
              <span>Build: <strong>${p.buildPrice}</strong></span>
              <span>Lot: <strong>${p.dimensions}</strong></span>
            </div>

            <div class="spec-row-4">
              <div><strong>${p.beds}</strong><span>Beds</span></div>
              <div><strong>${p.baths}</strong><span>Baths</span></div>
              <div><strong>${p.cars}</strong><span>Cars</span></div>
              <div><strong>${p.landSqm}m&sup2;</strong><span>Land</span></div>
            </div>

            <div class="hl-card-actions">
              <a href="home-and-land-detail.html?id=${encodeURIComponent(p.id)}" class="btn-makaan" style="flex: 1;">Inspect Package &rarr;</a>
              <a href="${p.designUrl}" class="dh-map-jump-btn">Floorplan</a>
            </div>
          </div>
        </article>
      `).join('');
    }

    function resetAll() {
      if (selRegion) selRegion.value = 'all';
      if (selType) selType.value = 'all';
      if (selStatus) selStatus.value = 'all';
      if (selSort) selSort.value = 'featured';
      render();
    }

    [selRegion, selType, selStatus, selSort].forEach(el => el?.addEventListener('change', render));
    resetBtn?.addEventListener('click', resetAll);

    render();
  });
})();
