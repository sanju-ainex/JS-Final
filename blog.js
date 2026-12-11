/* ==========================================================================
   JS Construction Sydney — Option 6 Editorial Journal Listing Controller
   Live Search + Topic Filtering -> Direct Links to blog-detail.html?id=...
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const articles = window.JS_BLOG_ARTICLES || [];
    const grid = document.getElementById('bl-articles-grid');
    const countText = document.getElementById('bl-count-text');
    const searchInput = document.getElementById('bl-search-input');
    const catTabs = Array.from(document.querySelectorAll('[data-bl-cat]'));

    if (!articles.length || !grid) return;

    let activeCat = 'all';
    let query = '';

    function renderGrid() {
      const q = query.trim().toLowerCase();
      const filtered = articles.filter(a => {
        if (activeCat !== 'all' && a.cat !== activeCat) return false;
        if (q) {
          const bodyText = (a.sections || []).map(s => `${s.heading} ${s.paragraphs.join(' ')}`).join(' ');
          const hay = `${a.title} ${a.excerpt} ${a.catLabel} ${bodyText}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (countText) {
        countText.textContent = `Showing ${filtered.length} guide${filtered.length === 1 ? '' : 's'}`;
      }

      if (!filtered.length) {
        grid.innerHTML = `
          <div style="grid-column: 1 / -1; background: #ffffff; border: 1px solid #e7e0d3; border-radius: 12px; padding: 48px 24px; text-align: center;">
            <h3 style="font-family: 'Plus Jakarta Sans', 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 24px; color: #16171c; margin-bottom: 8px;">No matching guides found</h3>
            <p style="font-size: 14.5px; color: #555962; margin-bottom: 20px;">Try clearing your search keyword or viewing all journal topics.</p>
            <button type="button" id="bl-reset-btn" class="btn-makaan">Show All Guides</button>
          </div>
        `;
        document.getElementById('bl-reset-btn')?.addEventListener('click', () => {
          activeCat = 'all';
          query = '';
          if (searchInput) searchInput.value = '';
          catTabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-bl-cat') === 'all'));
          renderGrid();
        });
        return;
      }

      grid.innerHTML = filtered.map(a => `
        <a href="blog-detail.html?id=${encodeURIComponent(a.id)}" class="bl-card">
          <div class="bl-card-img">
            <img src="${a.thumb}" alt="${a.title}" loading="lazy">
            <span class="bl-card-cat">${a.catLabel}</span>
          </div>
          <div class="bl-card-body">
            <div class="bl-meta-row">
              <span>${a.date}</span>
              <span>&middot;</span>
              <span>${a.readTime}</span>
            </div>
            <h3>${a.title}</h3>
            <p>${a.excerpt}</p>
            <span class="bl-read-link">Read Guide &rarr;</span>
          </div>
        </a>
      `).join('');
    }

    catTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        activeCat = tab.getAttribute('data-bl-cat') || 'all';
        catTabs.forEach(t => t.classList.toggle('active', t === tab));
        renderGrid();
      });
    });

    searchInput?.addEventListener('input', () => {
      query = searchInput.value || '';
      renderGrid();
    });

    renderGrid();
  });
})();
