/* ==========================================================================
   JS Construction Sydney — Option 6 Blog Detail Page Controller
   Loads full article by ?id= slug + TOC + Copy Link + Prev/Next + Related
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const articles = window.JS_BLOG_ARTICLES || [];
    if (!articles.length) return;

    const params = new URLSearchParams(window.location.search);
    const reqId = params.get('id');
    let idx = articles.findIndex(a => a.id === reqId);
    if (idx < 0) idx = 0;

    const article = articles[idx];

    // Update page title & hero
    document.title = `${article.title} | JS Construction Sydney`;
    const heroImg = document.getElementById('bld-hero-img');
    if (heroImg) { heroImg.src = article.img; heroImg.alt = article.title; }

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('bld-crumb-cat', article.catLabel);
    setText('bld-cat-pill', article.catLabel);
    setText('bld-date-time', `${article.date} · ${article.readTime}`);
    setText('bld-title', article.title);
    setText('bld-author-name', article.author);
    setText('bld-author-role', article.authorRole);
    setText('bld-excerpt', article.excerpt);
    setText('bld-pullquote', `“${article.pullQuote}”`);
    setText('bld-cta-title', article.ctaTitle);
    setText('bld-cta-copy', article.ctaCopy);

    const ctaBtn = document.getElementById('bld-cta-btn');
    if (ctaBtn) {
      ctaBtn.textContent = article.ctaLabel;
      ctaBtn.href = article.ctaUrl;
    }

    // Render structured prose sections & Table of Contents
    const sectionsWrap = document.getElementById('bld-sections-wrap');
    const tocList = document.getElementById('bld-toc-list');

    if (sectionsWrap) {
      sectionsWrap.innerHTML = article.sections.map((sec, i) => `
        <section id="sec-${i + 1}" class="bld-sec-block">
          <h2>${sec.heading}</h2>
          ${sec.paragraphs.map(p => `<p>${p}</p>`).join('')}
        </section>
      `).join('');
    }

    if (tocList) {
      tocList.innerHTML = article.sections.map((sec, i) => `
        <li><a href="#sec-${i + 1}"><span>0${i + 1}</span>${sec.heading}</a></li>
      `).join('');
    }

    // Takeaways
    const takeList = document.getElementById('bld-takeaways-list');
    if (takeList) {
      takeList.innerHTML = article.takeaways.map(t => `<li>${t}</li>`).join('');
    }

    // Prev / Next links
    const prevNext = document.getElementById('bld-prev-next');
    if (prevNext) {
      const prev = articles[(idx - 1 + articles.length) % articles.length];
      const next = articles[(idx + 1) % articles.length];
      prevNext.innerHTML = `
        <a href="blog-detail.html?id=${encodeURIComponent(prev.id)}" class="bld-pn-card">
          <small>&larr; Previous Guide</small>
          <strong>${prev.title}</strong>
        </a>
        <a href="blog-detail.html?id=${encodeURIComponent(next.id)}" class="bld-pn-card is-next">
          <small>Next Guide &rarr;</small>
          <strong>${next.title}</strong>
        </a>
      `;
    }

    // Related 3 articles
    const relatedGrid = document.getElementById('bld-related-grid');
    if (relatedGrid) {
      const others = articles.filter(a => a.id !== article.id).slice(0, 3);
      relatedGrid.innerHTML = others.map(a => `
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

    // Copy Link button
    const copyBtn = document.getElementById('bld-copy-link');
    copyBtn?.addEventListener('click', () => {
      const url = window.location.href;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url).then(() => {
          copyBtn.textContent = 'Link Copied ✓';
          setTimeout(() => { copyBtn.textContent = 'Copy Article Link'; }, 2400);
        });
      }
    });
  });
})();
