/* ==========================================================================
   JS Construction Sydney — Option 6 Interactive Inclusions Explorer
   Room-by-Room Matrix + Upgrade Filter + Material Showcase + Dossier Sync + FAQ
   ========================================================================== */

(function () {
  'use strict';

  const SPEC_ROWS = [
    // Kitchen & Pantry
    { zone: 'kitchen', label: 'Kitchen Island Benchtop', essential: '20mm silica-free stone', atelier: '40mm mitred waterfall stone', sovereign: '60mm natural quartzite or marble slab', diff: true },
    { zone: 'kitchen', label: 'Cooking Appliances', essential: '900mm Westinghouse oven & cooktop', atelier: '900mm Smeg Linea oven, cooktop & dishwasher', sovereign: 'Integrated Miele twin ovens, 900mm induction & wine column', diff: true },
    { zone: 'kitchen', label: 'Butler\'s Pantry & Scullery', essential: 'Walk-in pantry with laminated shelving', atelier: 'Fitted butler\'s pantry with 20mm stone & sink', sovereign: 'Full secondary spice kitchen with rangehood, stone & cabinetry', diff: true },
    { zone: 'kitchen', label: 'Cabinetry & Hardware', essential: 'Soft-close matte melamine doors & drawers', atelier: '2-pac polyurethane cabinetry with Blum soft-close', sovereign: 'Bespoke fluted timber veneer + finger-pull 2-pac joinery', diff: true },
    { zone: 'kitchen', label: 'Splashback & Sinkware', essential: 'Subway porcelain tile + double bowl stainless sink', atelier: 'Stone splashback + undermount granite/stainless sink', sovereign: 'Book-matched full-slab stone splashback + boiling/chilled tap', diff: true },

    // Bathrooms & Ensuites
    { zone: 'bath', label: 'Wet Area Wall Tiling', essential: '2.1m shower height + skirting tile to wet walls', atelier: 'Full floor-to-ceiling 600×600 porcelain tiling', sovereign: 'Full-height 600×1200 architectural porcelain & feature mosaic', diff: true },
    { zone: 'bath', label: 'Vanities & Basins', essential: 'Wall-hung stone-top vanity with ceramic inset basin', atelier: 'Floating custom vanity with twin above-counter basins', sovereign: 'Bespoke fluted timber twin vanity with natural stone trough', diff: true },
    { zone: 'bath', label: 'Tapware & Showers', essential: 'Chrome architectural mixer suite & rail shower', atelier: 'Brushed nickel or matte black mixers + rain head', sovereign: 'ABI brushed brass / gunmetal architectural suite + concealed mixers', diff: true },
    { zone: 'bath', label: 'Master Bathtub & Mirrors', essential: 'Inset acrylic bath + polished-edge frameless mirror', atelier: 'Freestanding sculptural bath + recessed LED shaving cabinet', sovereign: 'Natural composite stone freestanding bath + backlit arch mirrors', diff: true },
    { zone: 'bath', label: 'Waterproofing & Drainage', essential: 'AS3740 compliant membrane + stainless wastes', atelier: 'AS3740 compliant membrane + tiled linear strip drains', sovereign: 'Full-room tanked membrane + concealed architectural tile-insert drains', diff: true },

    // Structure & Ceilings
    { zone: 'structure', label: 'Ground & Upper Ceiling Heights', essential: '2.6m ground floor / 2.45m upper floor', atelier: '2.75m ground floor / 2.6m upper floor', sovereign: '3.0m ground floor / 2.75m upper floor + void options', diff: true },
    { zone: 'structure', label: 'Internal Doors & Cornices', essential: '2040mm flush doors + 90mm cove cornice', atelier: '2340mm flush doors + square-set living areas', sovereign: '2400mm solid-core doors + shadowline architectural ceilings', diff: true },
    { zone: 'structure', label: 'Flooring Throughout', essential: 'Porcelain tiles to living + quality carpet to beds', atelier: 'Engineered European oak + plush wool-blend carpet', sovereign: 'Wide-plank herringbone oak + premium wool carpet', diff: true },
    { zone: 'structure', label: 'Staircase Craftsmanship', essential: 'Carpeted timber stair with painted balustrade', atelier: 'Stained oak treads with frameless glass balustrade', sovereign: 'Cantilevered open-riser timber & architectural steel staircase', diff: true },
    { zone: 'structure', label: 'Structural Frame & Warranty', essential: 'Engineered waffle/piered slab + 6-yr NSW structural warranty', atelier: 'Engineered waffle/piered slab + 6-yr NSW structural warranty', sovereign: 'Engineered waffle/piered slab + 6-yr NSW structural warranty', diff: false },

    // Facade & Outdoor
    { zone: 'exterior', label: 'Glazing & Alfresco Doors', essential: 'Powder-coated aluminium sliding doors & windows', atelier: 'Commercial-grade corner stacker doors to alfresco', sovereign: 'Double-glazed thermally broken architectural sliders & louvers', diff: true },
    { zone: 'exterior', label: 'Front Entry Door', essential: '820mm glazed timber entry door with deadbolt', atelier: '1200mm wide architectural timber pivot door + smart lock', sovereign: '2400×1200 custom vertical-batten pivot door + biometric lock', diff: true },
    { zone: 'exterior', label: 'Roofing & Architectural Cladding', essential: 'Colorbond steel or flat concrete roof tile', atelier: 'Colorbond architectural Matt finish + rendered feature piers', sovereign: 'Standing-seam metal roof + natural stone / James Hardie cladding', diff: true },
    { zone: 'exterior', label: 'Alfresco & Outdoor Entertaining', essential: 'Undercover concrete alfresco with tiled finish', atelier: 'Tiled alfresco with gas BBQ point, fan & recessed LEDs', sovereign: 'Full outdoor kitchen with stone bench, built-in BBQ & bar fridge', diff: true },
    { zone: 'exterior', label: 'Driveway & Site Perimeter', essential: 'Coloured concrete driveway & front entry path', atelier: 'Exposed aggregate driveway + letterbox & clothesline', sovereign: 'Architectural honed concrete / paved driveway + facade uplighting', diff: true },

    // Climate & Smart Home
    { zone: 'smart', label: 'Air Conditioning', essential: 'Pre-wired ducted AC provision', atelier: 'Actron / Daikin multi-zone ducted reverse-cycle AC', sovereign: 'Linear slot-diffuser ducted AC with room-by-room smartphone control', diff: true },
    { zone: 'smart', label: 'Lighting & Electrical Plan', essential: 'LED downlights throughout + generous double GPOs', atelier: 'Architectural dimmable LEDs + feature island pendants', sovereign: 'Full designer lighting plan, cove LED strips & smart dimmer scenes', diff: true },
    { zone: 'smart', label: 'Solar, EV & Thermal Efficiency', essential: 'BASIX 7-Star insulation + rainwater tank', atelier: 'BASIX 7-Star + 6.6kW solar provision + EV charger circuit', sovereign: '10kW solar panel system, 3-phase power & dedicated EV wallbox ready', diff: true },
    { zone: 'smart', label: 'Security & Studio Visualisation', essential: 'Video intercom & NBN lead-in', atelier: 'Bosch alarm, Hikvision intercom & North Sydney Studio consultation', sovereign: 'Smart CCTV package + complimentary 3D Interior Design Walkthrough', diff: true }
  ];

  const SPACE_SHOWCASE = {
    kitchen: {
      img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1500&h=950&q=85',
      badge: 'Chef\'s Culinary Hub',
      title: 'Sculptural Stone Islands & Concealed Butler\'s Pantries',
      desc: 'Designed as the heart of Sydney entertaining — pairing book-matched stone benchtops, integrated European cooking technology, and soft-close architectural cabinetry built to endure decades.',
      materials: [
        { k: 'Stone Craft', v: '20mm to 60mm Natural Quartzite & Silica-Free Slabs' },
        { k: 'Appliance Partners', v: 'Miele, Smeg Linea & Westinghouse 900mm Suites' },
        { k: 'Joinery Precision', v: 'Blum Soft-Close Runners & Custom Fluted Profiles' },
        { k: 'Hidden Utility', v: 'Dedicated Butler\'s Pantry & Full Spice Kitchen Options' }
      ]
    },
    bath: {
      img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1500&h=950&q=85',
      badge: 'Private Day-Spa Sanctuary',
      title: 'Full-Height Porcelain, Natural Stone & Brushed Brass',
      desc: 'Every master ensuite and powder room is conceived as a serene hotel retreat — featuring linear concealed drainage, recessed backlit mirrors, and tactile brushed metallic tapware.',
      materials: [
        { k: 'Large-Format Tile', v: '600×1200 Architectural Porcelain Floor-to-Ceiling' },
        { k: 'Designer Tapware', v: 'Brushed Brass, Gunmetal & Matte Black Collections' },
        { k: 'Sculptural Bathing', v: 'Freestanding Composite Stone & Deep Soaking Tubs' },
        { k: 'Smart Storage', v: 'Recessed LED Shaving Cabinets & Shower Niches' }
      ]
    },
    living: {
      img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&h=950&q=85',
      badge: 'Architectural Volume',
      title: 'Soaring 3.0m Ceilings, Oak Flooring & Bespoke Stairs',
      desc: 'Light, proportion, and quiet craftsmanship define JS Construction interiors — uniting shadowline ceilings, engineered European oak boards, and custom timber-and-glass staircases.',
      materials: [
        { k: 'Ceiling Profiles', v: 'Up to 3.0m Ground Heights & Shadowline Plastering' },
        { k: 'Timber Flooring', v: 'Wide-Plank Engineered European Oak & Herringbone' },
        { k: 'Feature Staircases', v: 'Open-Riser Stained Oak & Frameless Glass Balustrade' },
        { k: 'Climate Comfort', v: 'Architectural Linear Slot Diffusers & Smart Zoning' }
      ]
    },
    envelope: {
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1500&h=950&q=85',
      badge: 'Street Presence & Performance',
      title: 'Thermally Broken Glazing & Timeless Sydney Facades',
      desc: 'Engineered for coastal air, bushfire zones, and Sydney summers — blending rendered masonry, natural stone piers, commercial-grade corner stackers, and future-ready solar/EV infrastructure.',
      materials: [
        { k: 'Architectural Glazing', v: 'Double-Glazed Thermally Broken Aluminium Sliders' },
        { k: 'Signature Entries', v: '1200mm Wide Timber Pivot Doors & Biometric Locks' },
        { k: 'Energy Future', v: 'BASIX 7-Star Thermal Envelope, Solar & EV Ready' },
        { k: 'Outdoor Living', v: 'Covered Tiled Alfresco with Built-In Stone BBQ Hub' }
      ]
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const tbody = document.getElementById('inc-spec-tbody');
    const zoneTabs = Array.from(document.querySelectorAll('[data-inc-zone]'));
    const diffToggle = document.getElementById('inc-upgrades-only');
    const tableEl = document.getElementById('inc-spec-table');

    let activeZone = 'all';

    function renderMatrix() {
      if (!tbody) return;
      const upgradesOnly = Boolean(diffToggle?.checked);
      const rows = SPEC_ROWS.filter(r => {
        if (activeZone !== 'all' && r.zone !== activeZone) return false;
        if (upgradesOnly && !r.diff) return false;
        return true;
      });

      tbody.innerHTML = rows.map(r => `
        <tr class="${r.diff ? 'is-upgrade-row' : ''}">
          <th>${r.label}</th>
          <td data-col-tier="essential">${r.essential}</td>
          <td data-col-tier="atelier" class="is-col-atelier">${r.atelier}</td>
          <td data-col-tier="sovereign" class="is-col-sovereign">${r.sovereign}</td>
        </tr>
      `).join('');
    }

    zoneTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        activeZone = tab.getAttribute('data-inc-zone') || 'all';
        zoneTabs.forEach(t => t.classList.toggle('active', t === tab));
        renderMatrix();
      });
    });

    diffToggle?.addEventListener('change', renderMatrix);

    // Highlight column from tier cards
    document.querySelectorAll('[data-highlight-tier]').forEach(link => {
      link.addEventListener('click', () => {
        const tier = link.getAttribute('data-highlight-tier');
        if (!tableEl) return;
        tableEl.setAttribute('data-focus-tier', tier || '');
      });
    });

    // Visual Space Material Showcase
    const spaceBtns = Array.from(document.querySelectorAll('[data-space]'));
    const spaceImg = document.getElementById('inc-space-img');
    const spaceBadge = document.getElementById('inc-space-badge');
    const spaceTitle = document.getElementById('inc-space-title');
    const spaceDesc = document.getElementById('inc-space-desc');
    const spaceMaterials = document.getElementById('inc-space-materials');

    function renderSpace(key) {
      const data = SPACE_SHOWCASE[key] || SPACE_SHOWCASE.kitchen;
      if (spaceImg) { spaceImg.src = data.img; spaceImg.alt = data.title; }
      if (spaceBadge) spaceBadge.textContent = data.badge;
      if (spaceTitle) spaceTitle.textContent = data.title;
      if (spaceDesc) spaceDesc.textContent = data.desc;
      if (spaceMaterials) {
        spaceMaterials.innerHTML = data.materials.map(m => `
          <div class="inc-mat-card">
            <small>${m.k}</small>
            <strong>${m.v}</strong>
          </div>
        `).join('');
      }
    }

    spaceBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        spaceBtns.forEach(b => b.classList.toggle('active', b === btn));
        renderSpace(btn.getAttribute('data-space'));
      });
    });

    // Dossier Selector Sync (from tier cards + selector cards + select dropdown)
    const dossierCards = Array.from(document.querySelectorAll('[data-dossier-tier]'));
    const formSelect = document.getElementById('inc-form-edition');

    function selectDossier(val) {
      if (formSelect && val) formSelect.value = val;
      dossierCards.forEach(c => c.classList.toggle('active', c.getAttribute('data-dossier-tier') === val));
    }

    dossierCards.forEach(card => {
      card.addEventListener('click', () => selectDossier(card.getAttribute('data-dossier-tier')));
    });

    formSelect?.addEventListener('change', () => selectDossier(formSelect.value));

    document.querySelectorAll('[data-select-edition]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectDossier(btn.getAttribute('data-select-edition'));
        document.getElementById('dossier-request')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Interactive FAQ Accordion
    const faqItems = Array.from(document.querySelectorAll('#inc-faq-list .hg-faq-item'));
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

    // Boot
    renderMatrix();
    renderSpace('kitchen');
  });
})();
