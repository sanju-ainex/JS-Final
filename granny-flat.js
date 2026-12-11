/* ==========================================================================
   JS Construction Sydney — Option 6 House & Granny Flat Interactive Controller
   Dual-Purpose Vision Switcher + Yield Estimator + Plan Filter + FAQ Accordion
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Multi-Generational vs. Investment Vision Switcher
    const modeBtns = Array.from(document.querySelectorAll('[data-hg-mode]'));
    const panelFamily = document.getElementById('hg-panel-family');
    const panelInvest = document.getElementById('hg-panel-invest');
    const modeImg = document.getElementById('hg-mode-img');
    const modeKicker = document.getElementById('hg-mode-kicker');
    const modeCaption = document.getElementById('hg-mode-caption');

    const MODE_MEDIA = {
      family: {
        img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&h=950&q=85',
        kicker: 'Family-First Architecture',
        caption: 'Two households sharing one prestigious Sydney address — each with its own rhythm.'
      },
      invest: {
        img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&h=950&q=85',
        kicker: 'Dual-Yield Equity Strategy',
        caption: 'Two independent rental streams engineered under one Torrens title with zero strata fees.'
      }
    };

    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-hg-mode');
        modeBtns.forEach(b => {
          const isAct = b === btn;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-selected', String(isAct));
        });
        panelFamily?.classList.toggle('active', mode === 'family');
        panelInvest?.classList.toggle('active', mode === 'invest');
        const info = MODE_MEDIA[mode];
        if (info) {
          if (modeImg) modeImg.src = info.img;
          if (modeKicker) modeKicker.textContent = info.kicker;
          if (modeCaption) modeCaption.textContent = info.caption;
        }
      });
    });

    // 2. Interactive Granny Flat Rental Yield Estimator
    const slider = document.getElementById('hg-yield-slider');
    const outWeekly = document.getElementById('hg-yield-weekly');
    const outAnnual = document.getElementById('hg-yield-annual');
    const out5yr = document.getElementById('hg-yield-5yr');

    function updateYield() {
      if (!slider) return;
      const wk = Number(slider.value);
      const yr = wk * 52;
      const fiveYr = yr * 5;
      if (outWeekly) outWeekly.textContent = `$${wk.toLocaleString()} / week`;
      if (outAnnual) outAnnual.textContent = `$${yr.toLocaleString()} / yr`;
      if (out5yr) out5yr.textContent = `$${fiveYr.toLocaleString()}`;
    }

    slider?.addEventListener('input', updateYield);
    updateYield();

    // 3. Collection Category Filter Tabs
    const catTabs = Array.from(document.querySelectorAll('[data-hg-cat]'));
    const planCards = Array.from(document.querySelectorAll('[data-hg-plan]'));

    catTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const cat = tab.getAttribute('data-hg-cat');
        catTabs.forEach(t => t.classList.toggle('active', t === tab));
        planCards.forEach(card => {
          const c = card.getAttribute('data-hg-plan');
          card.style.display = (cat === 'all' || c === cat) ? 'flex' : 'none';
        });
      });
    });

    // 4. Interactive FAQ Accordion
    const faqItems = Array.from(document.querySelectorAll('.hg-faq-item'));
    faqItems.forEach(item => {
      const btn = item.querySelector('.hg-faq-q');
      btn?.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(other => {
          other.classList.remove('open');
          other.querySelector('.hg-faq-q')?.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  });
})();
