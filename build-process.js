/* ==========================================================================
   JS Construction Sydney — Option 6 Interactive Build Process Controller
   5-Phase Architectural Navigator + 6-Stage HIA Visualizer + Timeline Estimator
   ========================================================================== */

(function () {
  'use strict';

  const PHASES = [
    {
      roman: 'PHASE I',
      kicker: 'Phase 01 · Groundwork & Feasibility',
      title: 'Discovery & Site Science',
      duration: 'Weeks 1 – 3',
      output: 'Written Site Feasibility & Preliminary Budget Matrix',
      role: 'Senior Design Director & Site Estimator',
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&h=950&q=85',
      lead: 'Before a single floorplan line is drawn, we study your Sydney land scientifically — analysing contour fall, solar trajectory, sewer encasement, zoning overlays, and realistic knockdown or excavation allowances so your budget starts on solid ground.',
      items: [
        { num: '01', title: 'Lifestyle & Spatial Briefing', desc: 'Map how your family gathers, works, entertains, and evolves over the next 15 years.' },
        { num: '02', title: 'Contour Survey & Geotechnical Boreholes', desc: 'Commission precise land levels, soil reactivity testing, and Sydney Water diagram checks.' },
        { num: '03', title: 'Itemised Site Allowance Summary', desc: 'Receive a transparent preliminary costing separating construction, site works, and approvals.' }
      ]
    },
    {
      roman: 'PHASE II',
      kicker: 'Phase 02 · Architectural Drafting & Consent',
      title: 'Architecture, Engineering & Approvals',
      duration: 'Weeks 4 – 12',
      output: 'Approved Construction Drawings & Fixed-Price HIA Contract',
      role: 'Lead Architect & Town Planning Coordinator',
      img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&h=950&q=85',
      lead: 'We tailor your floorplan and street elevation to capture natural northern light while navigating NSW CDC or local Council DA rules smoothly — locking in structural engineering and a fixed-price building contract with zero ambiguity.',
      items: [
        { num: '01', title: 'Bespoke Floorplan & Facade Articulation', desc: 'Refine room proportions, ceiling voids, window placements, and street presence with unlimited concept polish.' },
        { num: '02', title: 'Structural, Stormwater & BASIX 7-Star', desc: 'Complete slab engineering, drainage design, and thermal energy certification in-house.' },
        { num: '03', title: 'CDC Private Certifier or Council DA Lodgement', desc: 'We manage every submission, neighbour notification, and council RFI right through to formal consent.' }
      ]
    },
    {
      roman: 'PHASE III',
      kicker: 'Phase 03 · Tactile Materiality & 3D Preview',
      title: 'North Sydney Studio Curation',
      duration: 'Weeks 10 – 14',
      output: 'Approved 3D Interior Model & Signed Finish Schedule',
      role: 'Principal Interior Designer',
      img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&h=950&q=85',
      lead: 'Step inside our North Sydney Selections Pavilion to touch full natural stone slabs, brushed brass tapware, oak timber boards, and lighting profiles — then walk through your finished rooms in photorealistic 3D before construction begins.',
      items: [
        { num: '01', title: 'Curated Surface & Joinery Palette', desc: 'Pair stone islands, fluted veneers, porcelain formats, and exterior masonry in natural studio light.' },
        { num: '02', title: 'Electrical, Lighting & Smart Home Mapping', desc: 'Plot every architectural pendant, LED cove strip, linear AC diffuser, and EV charger point.' },
        { num: '03', title: 'Pre-Construction 3D Sign-Off', desc: 'Confirm every detail visually so our site trades execute your vision cleanly with zero guesswork.' }
      ]
    },
    {
      roman: 'PHASE IV',
      kicker: 'Phase 04 · Director-Led Site Craft',
      title: 'Master On-Site Construction',
      duration: 'Months 4 – 11',
      output: '7 Signed Quality Hold Points & Weekly Friday Photo Logs',
      role: 'Dedicated Sydney Site Supervisor',
      img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&h=950&q=85',
      lead: 'Our long-standing Sydney master trades bring your architectural drawings to life under tight daily supervision. You receive Friday photo progress updates and scheduled on-site walkthroughs at every major structural milestone.',
      items: [
        { num: '01', title: 'Precision Slab, Steel & Frame Execution', desc: 'Laser-leveled formwork, heavy structural steel beams, and independent engineer inspection at every stage.' },
        { num: '02', title: 'Envelope, Waterproofing & Bespoke Joinery', desc: 'Flood-tested wet areas, shadowline gyprock ceilings, mitred stone installation, and European appliance fit-off.' },
        { num: '03', title: 'Weekly Communication & Client Walkthroughs', desc: 'Walk the site with your supervisor at Frame, Pre-Linings, and Practical Completion.' }
      ]
    },
    {
      roman: 'PHASE V',
      kicker: 'Phase 05 · Celebration & Long-Term Stewardship',
      title: 'Handover & 6-Year Care',
      duration: 'Handover & Beyond',
      output: 'Occupation Certificate, Keys & 90-Day Settling Care',
      role: 'Construction Director & Aftercare Craftsman',
      img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&h=950&q=85',
      lead: 'Before we hand over your keys, our directors complete an exhaustive 120-point quality audit. Once you settle in, our relationship continues with a dedicated 90-day fine-tuning visit and full NSW structural protection.',
      items: [
        { num: '01', title: '120-Point Director Pre-Handover Audit', desc: 'Every door latch, paint edge, stone mitre, and smart control is inspected in natural daylight.' },
        { num: '02', title: 'Complete Homeowner Dossier & Orientation', desc: 'Receive your Occupation Certificate, appliance manuals, warranty certificates, and live systems tour.' },
        { num: '03', title: '90-Day Maintenance Return & 6-Year Guarantee', desc: 'Our finishing craftsman returns after your first season in the home to adjust any natural settling.' }
      ]
    }
  ];

  const MILESTONES = [
    {
      pct: 15,
      title: 'Site Excavation, Piering & Engineered Slab',
      desc: 'Demolition (if KDR), bulk earthworks, bored piers, under-slab drainage and electrical conduits, vapour barriers, and reinforced steel concrete pour.',
      inspectTitle: 'Geotech, Plumbing & Structural Slab Sign-Off',
      inspectDesc: 'Independent structural engineer inspects reinforcement cages and pier depths prior to pouring concrete.',
      walkTitle: 'Friday Progress Photos & Slab Confirmation',
      walkDesc: 'Watch your home\'s true footprint take shape on site with high-resolution overhead photography.'
    },
    {
      pct: 35,
      title: 'Structural Steel, Precision Framing & Roof Trusses',
      desc: 'Erection of load-bearing structural steel portals, engineered wall framing, upper-floor joists, roof trusses, and architectural balcony cantilevers.',
      inspectTitle: 'Certifier & Structural Frame Inspection',
      inspectDesc: 'Every tie-down, bracing wall, beam weld, and floor level is verified plumb before external cladding starts.',
      walkTitle: 'Guided Frame Walkthrough On Site',
      walkDesc: 'Stand inside your living void and bedrooms for the first time with your supervisor to confirm electrical and lighting heights.'
    },
    {
      pct: 60,
      title: 'Weather-Tight Lock-Up Envelope',
      desc: 'Colorbond or architectural roofing, brickwork and render preparation, thermally broken aluminium glazing, entry pivot frame, and secure external doors.',
      inspectTitle: 'Sarking, Flashing & Glazing Compliance Check',
      inspectDesc: 'Full weatherproofing inspection of window flashings, roof penetrations, and acoustic insulation cavities.',
      walkTitle: 'Pre-Linings Walkthrough & Joinery Check-Measure',
      walkDesc: 'Walk through the weather-tight structure while our stone and cabinetmakers laser-measure every kitchen and bathroom wall.'
    },
    {
      pct: 80,
      title: 'Internal Linings, Waterproofing & Custom Joinery',
      desc: 'Shadowline plasterboard ceilings, AS3740 wet-area waterproofing, floor-to-ceiling porcelain tiling, custom cabinetry, natural stone benchtops, and architectural stairs.',
      inspectTitle: 'Mandatory Wet-Area Waterproofing Certification',
      inspectDesc: 'Certifier inspects and signs off continuous tanked waterproofing membranes before a single bathroom tile is laid.',
      walkTitle: 'Stone & Cabinetry Installation Preview',
      walkDesc: 'See your North Sydney Studio selections come together — from book-matched quartzite islands to bespoke vanity joinery.'
    },
    {
      pct: 95,
      title: 'Designer Fit-Off, Painting & Smart Commissioning',
      desc: 'Three-coat low-VOC interior painting, European oak flooring, brushed brass tapware, integrated Miele/Smeg appliances, ducted linear AC, solar & EV commissioning.',
      inspectTitle: 'Electrical, Gas, Plumbing & BASIX Certificates',
      inspectDesc: 'Licensed trades issue NSW compliance certificates alongside independent thermal and safety switch testing.',
      walkTitle: 'Pre-Practical Completion Inspection',
      walkDesc: 'Walk every room alongside our senior supervisor to inspect finishes and verify your home meets JS Master-Build standards.'
    },
    {
      pct: 100,
      title: 'Final Quality Sign-Off, OC & Key Handover',
      desc: 'Professional builder\'s detail clean, external driveway & landscape tie-in, final Occupation Certificate issuance, and celebratory key handover.',
      inspectTitle: 'Final Certifier Occupation Certificate (OC)',
      inspectDesc: 'Formal sign-off confirming full compliance with NSW Building Code, council conditions, and structural engineering.',
      walkTitle: 'Keys In Hand & 90-Day Aftercare Schedule',
      walkDesc: 'Receive your embossed handover portfolio, live home orientation, and scheduled 90-day post-move-in craftsmanship check.'
    }
  ];

  const TIMELINES = {
    single: {
      label: 'Single Storey',
      scopeText: 'Single Storey Custom',
      cdc: { total: '9 – 11 Months Total', draft: '5 – 7 Weeks', approve: '4 – 6 Weeks', build: '6 – 8 Months', widths: [20, 18, 56, 6], lefts: [0, 17, 32, 88] },
      da:  { total: '11 – 14 Months Total', draft: '6 – 8 Weeks', approve: '10 – 14 Weeks', build: '6 – 8 Months', widths: [18, 28, 49, 5], lefts: [0, 16, 42, 91] }
    },
    double: {
      label: 'Double Storey',
      scopeText: 'Double Storey Luxury',
      cdc: { total: '11 – 13 Months Total', draft: '6 – 8 Weeks', approve: '5 – 7 Weeks', build: '8 – 10 Months', widths: [20, 18, 58, 6], lefts: [0, 17, 33, 91] },
      da:  { total: '13 – 16 Months Total', draft: '7 – 9 Weeks', approve: '12 – 16 Weeks', build: '8 – 10 Months', widths: [18, 28, 50, 5], lefts: [0, 16, 42, 92] }
    },
    kdr: {
      label: 'Knockdown Rebuild',
      scopeText: 'Knockdown Rebuild',
      cdc: { total: '12 – 14 Months Total', draft: '6 – 8 Weeks', approve: '6 – 8 Weeks (+ Demo)', build: '9 – 10 Months', widths: [19, 21, 56, 6], lefts: [0, 17, 36, 92] },
      da:  { total: '14 – 17 Months Total', draft: '8 – 10 Weeks', approve: '14 – 18 Weeks (+ Demo)', build: '9 – 11 Months', widths: [18, 30, 48, 5], lefts: [0, 16, 44, 92] }
    },
    dual: {
      label: 'House & Granny',
      scopeText: 'House & Granny Flat',
      cdc: { total: '11 – 13 Months Total', draft: '6 – 8 Weeks', approve: '5 – 7 Weeks (Combined)', build: '8 – 10 Months', widths: [20, 18, 58, 6], lefts: [0, 17, 33, 91] },
      da:  { total: '13 – 16 Months Total', draft: '7 – 9 Weeks', approve: '12 – 16 Weeks', build: '9 – 10 Months', widths: [18, 28, 50, 5], lefts: [0, 16, 42, 92] }
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    // 1. 5-Phase Interactive Navigator
    const railTabs = Array.from(document.querySelectorAll('[data-phase-idx]'));
    const counterEl = document.getElementById('bp-phase-counter');
    const stageImg = document.getElementById('bp-stage-img');
    const stageRoman = document.getElementById('bp-stage-roman');
    const stageDuration = document.getElementById('bp-stage-duration');
    const stageOutput = document.getElementById('bp-stage-output');
    const stageKicker = document.getElementById('bp-stage-kicker');
    const stageTitle = document.getElementById('bp-stage-title');
    const stageLead = document.getElementById('bp-stage-lead');
    const stageItems = document.getElementById('bp-stage-items');
    const stageRole = document.getElementById('bp-stage-lead-role');

    let activePhase = 0;

    function renderPhase(idx) {
      activePhase = (idx + PHASES.length) % PHASES.length;
      const p = PHASES[activePhase];
      railTabs.forEach((t, i) => {
        const isAct = i === activePhase;
        t.classList.toggle('active', isAct);
        t.setAttribute('aria-selected', String(isAct));
      });
      if (counterEl) counterEl.textContent = `Phase 0${activePhase + 1} / 0${PHASES.length}`;
      if (stageImg) { stageImg.src = p.img; stageImg.alt = p.title; }
      if (stageRoman) stageRoman.textContent = p.roman;
      if (stageDuration) stageDuration.textContent = p.duration;
      if (stageOutput) stageOutput.textContent = p.output;
      if (stageKicker) stageKicker.textContent = p.kicker;
      if (stageTitle) stageTitle.textContent = p.title;
      if (stageLead) stageLead.textContent = p.lead;
      if (stageRole) stageRole.textContent = p.role;
      if (stageItems) {
        stageItems.innerHTML = p.items.map(it => `
          <div class="bp-deliv-row">
            <span class="bp-deliv-num">${it.num}</span>
            <div>
              <h4>${it.title}</h4>
              <p>${it.desc}</p>
            </div>
          </div>
        `).join('');
      }
    }

    railTabs.forEach(tab => {
      tab.addEventListener('click', () => renderPhase(Number(tab.getAttribute('data-phase-idx'))));
    });
    document.getElementById('bp-prev-phase')?.addEventListener('click', () => renderPhase(activePhase - 1));
    document.getElementById('bp-next-phase')?.addEventListener('click', () => renderPhase(activePhase + 1));

    // Hero Compass Quick Jumps
    document.querySelectorAll('[data-jump-phase]').forEach(btn => {
      btn.addEventListener('click', () => {
        renderPhase(Number(btn.getAttribute('data-jump-phase')));
        document.getElementById('phase-navigator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // 2. 6-Stage Construction & HIA Payment Visualizer
    const mileBtns = Array.from(document.querySelectorAll('[data-mile-idx]'));
    const milePct = document.getElementById('bp-mile-pct');
    const mileFill = document.getElementById('bp-mile-fill');
    const mileTitle = document.getElementById('bp-mile-title');
    const mileDesc = document.getElementById('bp-mile-desc');
    const mileInspectTitle = document.getElementById('bp-mile-inspect-title');
    const mileInspectDesc = document.getElementById('bp-mile-inspect-desc');
    const mileWalkTitle = document.getElementById('bp-mile-walk-title');
    const mileWalkDesc = document.getElementById('bp-mile-walk-desc');

    function renderMilestone(idx) {
      const m = MILESTONES[idx] || MILESTONES[0];
      mileBtns.forEach((b, i) => {
        b.classList.toggle('active', i === idx);
        b.classList.toggle('passed', i < idx);
      });
      if (milePct) milePct.textContent = `${m.pct}% Complete`;
      if (mileFill) mileFill.style.width = `${m.pct}%`;
      if (mileTitle) mileTitle.textContent = m.title;
      if (mileDesc) mileDesc.textContent = m.desc;
      if (mileInspectTitle) mileInspectTitle.textContent = m.inspectTitle;
      if (mileInspectDesc) mileInspectDesc.textContent = m.inspectDesc;
      if (mileWalkTitle) mileWalkTitle.textContent = m.walkTitle;
      if (mileWalkDesc) mileWalkDesc.textContent = m.walkDesc;
    }

    mileBtns.forEach(btn => {
      btn.addEventListener('click', () => renderMilestone(Number(btn.getAttribute('data-mile-idx'))));
    });

    // 3. Interactive Timeline Estimator
    const typeChips = Array.from(document.querySelectorAll('[data-tl-type]'));
    const pathChips = Array.from(document.querySelectorAll('[data-tl-path]'));
    const tlTotal = document.getElementById('bp-tl-total-text');
    const tlTag = document.getElementById('bp-tl-tag');
    const gDraft = document.getElementById('bp-g-draft');
    const gApprove = document.getElementById('bp-g-approve');
    const gBuild = document.getElementById('bp-g-build');
    const gbDraft = document.getElementById('bp-gb-draft');
    const gbApprove = document.getElementById('bp-gb-approve');
    const gbBuild = document.getElementById('bp-gb-build');
    const gbKeys = document.getElementById('bp-gb-keys');
    const scopeSelect = document.getElementById('bp-scope');

    let curType = 'double';
    let curPath = 'cdc';

    function renderTimeline() {
      const cfg = TIMELINES[curType];
      const data = cfg[curPath];
      if (tlTotal) tlTotal.textContent = data.total;
      if (tlTag) tlTag.textContent = `${cfg.label} · ${curPath.toUpperCase()}`;
      if (gDraft) gDraft.textContent = data.draft;
      if (gApprove) gApprove.textContent = data.approve;
      if (gBuild) gBuild.textContent = data.build;
      if (gbDraft) { gbDraft.style.left = `${data.lefts[0]}%`; gbDraft.style.width = `${data.widths[0]}%`; }
      if (gbApprove) { gbApprove.style.left = `${data.lefts[1]}%`; gbApprove.style.width = `${data.widths[1]}%`; }
      if (gbBuild) { gbBuild.style.left = `${data.lefts[2]}%`; gbBuild.style.width = `${data.widths[2]}%`; }
      if (gbKeys) { gbKeys.style.left = `${data.lefts[3]}%`; gbKeys.style.width = `${data.widths[3]}%`; }
      if (scopeSelect) scopeSelect.value = cfg.scopeText;
    }

    typeChips.forEach(chip => {
      chip.addEventListener('click', () => {
        curType = chip.getAttribute('data-tl-type');
        typeChips.forEach(c => c.classList.toggle('active', c === chip));
        renderTimeline();
      });
    });

    pathChips.forEach(chip => {
      chip.addEventListener('click', () => {
        curPath = chip.getAttribute('data-tl-path');
        pathChips.forEach(c => c.classList.toggle('active', c === chip));
        renderTimeline();
      });
    });

    // Boot all interactive modules
    renderPhase(0);
    renderMilestone(0);
    renderTimeline();
  });
})();
