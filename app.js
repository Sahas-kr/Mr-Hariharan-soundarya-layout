(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const esc = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  // State
  let activeFloorId = data.floors[0].id;
  let activeStructId = data.structuralTabs[0].id;
  let activeArchiveCat = 'all';
  let lightboxItems = [];
  let lightboxIndex = 0;
  let zoomScale = 1;

  // Print button
  document.getElementById('printPortfolioBtn')?.addEventListener('click', () => {
    window.print();
  });

  // 0. 3D Elevation Hero Carousel
  const carouselEl = document.getElementById('elevationCarousel');
  const carouselTrack = document.getElementById('carouselTrack');
  const carouselThumbs = document.getElementById('carouselThumbs');
  const carouselTitle = document.getElementById('carouselTitle');
  const carouselCaption = document.getElementById('carouselCaption');
  const carouselBadge = document.getElementById('carouselBadge');
  const printElevationStrip = document.getElementById('printElevationStrip');
  let activeSlide = 0;
  let carouselTimer = null;

  function renderElevationCarousel() {
    const slides = data.elevations || [];
    if (!slides.length || !carouselTrack) return;

    carouselTrack.innerHTML = slides
      .map(
        (s, idx) => `
        <div class="carousel-slide" data-elev-idx="${idx}" title="Click to zoom 3D elevation">
          <img src="${esc(s.img)}" alt="${esc(s.title)}" />
        </div>`
      )
      .join('');

    carouselThumbs.innerHTML = slides
      .map(
        (s, idx) => `
        <button type="button" class="carousel-thumb ${idx === 0 ? 'active' : ''}" data-thumb-idx="${idx}">
          <img src="${esc(s.img)}" alt="${esc(s.title)}" />
          <span>${esc(s.title.split('(')[0].trim())}</span>
        </button>`
      )
      .join('');

    if (printElevationStrip) {
      printElevationStrip.innerHTML = slides
        .map(
          (s) => `
          <div class="print-elevation-card">
            <img src="${esc(s.img)}" alt="${esc(s.title)}" />
            <span>${esc(s.title)}</span>
          </div>`
        )
        .join('');
    }

    const updateSlide = (nextIdx) => {
      activeSlide = (nextIdx + slides.length) % slides.length;
      const cur = slides[activeSlide];
      carouselTrack.style.transform = `translateX(-${activeSlide * 100}%)`;
      carouselTitle.textContent = cur.title;
      carouselCaption.textContent = cur.caption;
      carouselBadge.textContent = cur.badge;
      carouselThumbs.querySelectorAll('.carousel-thumb').forEach((b, i) => {
        b.classList.toggle('active', i === activeSlide);
      });
    };

    const openElevationLightbox = (idx) => {
      const items = slides.map((s) => ({
        title: s.title,
        subtitle: s.caption,
        img: s.img,
        pdf: 'Soundarya-Residence-Client-Portfolio.pdf'
      }));
      openLightbox(items, idx);
    };

    carouselTrack.querySelectorAll('.carousel-slide').forEach((slideEl) => {
      slideEl.addEventListener('click', () => {
        openElevationLightbox(Number(slideEl.dataset.elevIdx) || 0);
      });
    });

    carouselThumbs.querySelectorAll('.carousel-thumb').forEach((btn) => {
      btn.addEventListener('click', () => updateSlide(Number(btn.dataset.thumbIdx) || 0));
    });

    document.getElementById('carouselPrev')?.addEventListener('click', () => updateSlide(activeSlide - 1));
    document.getElementById('carouselNext')?.addEventListener('click', () => updateSlide(activeSlide + 1));
    document.getElementById('carouselZoomBtn')?.addEventListener('click', () => openElevationLightbox(activeSlide));

    const startAuto = () => {
      stopAuto();
      carouselTimer = window.setInterval(() => updateSlide(activeSlide + 1), 5000);
    };
    const stopAuto = () => {
      if (carouselTimer) {
        window.clearInterval(carouselTimer);
        carouselTimer = null;
      }
    };

    carouselEl?.addEventListener('mouseenter', stopAuto);
    carouselEl?.addEventListener('mouseleave', startAuto);
    updateSlide(0);
    startAuto();
  }

  // 1. Floor Explorer
  const floorTabBar = document.getElementById('floorTabBar');
  const floorExplorer = document.getElementById('floorExplorer');

  function renderFloorTabs() {
    floorTabBar.innerHTML = data.floors
      .map(
        (f) => `
        <button type="button" class="tab-btn ${f.id === activeFloorId ? 'active' : ''}"
          role="tab" aria-selected="${f.id === activeFloorId}" data-floor="${esc(f.id)}">
          ${esc(f.shortLabel)}
        </button>`
      )
      .join('');

    floorTabBar.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFloorId = btn.dataset.floor;
        renderFloorTabs();
        renderFloorDetail();
      });
    });
  }

  function renderFloorDetail() {
    const floor = data.floors.find((f) => f.id === activeFloorId) || data.floors[0];
    floorExplorer.innerHTML = `
      <div class="drawing-stage">
        <div class="drawing-stage-bar">
          <strong>${esc(floor.label)} Blueprint</strong>
          <span>${esc(floor.sheetRef)}</span>
        </div>
        <div class="drawing-stage-media" id="activeFloorDrawing" title="Click to zoom blueprint">
          <img src="${esc(floor.drawingImage)}" alt="${esc(floor.title)}" />
          <span class="zoom-hint">Click to Zoom &amp; Inspect</span>
        </div>
      </div>

      <div class="floor-details-panel">
        <div class="floor-panel-head">
          <h3>${esc(floor.title)}</h3>
          <span class="floor-height-pill">${esc(floor.height)}</span>
        </div>
        <p class="floor-summary">${esc(floor.summary)}</p>

        <div class="room-list">
          ${floor.rooms
            .map(
              (r) => `
            <div class="room-card">
              <div class="room-name">${esc(r.name)}</div>
              <div class="room-dim">${esc(r.dim)}</div>
              <div class="room-note">${esc(r.note)}</div>
            </div>`
            )
            .join('')}
        </div>

        <strong style="display:block; font-size:0.84rem; text-transform:uppercase; letter-spacing:0.06em; color:var(--accent-bronze); margin-bottom:0.5rem;">
          Architectural &amp; Structural Highlights
        </strong>
        <ul class="highlights-list">
          ${floor.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
        </ul>

        <div style="margin-top: 1.4rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="zoomFloorBtn">Full-Screen Zoom View</button>
          <a href="${esc(floor.pdfLink)}" target="_blank" rel="noopener" class="btn btn-outline-dark">Open Source PDF ↗</a>
        </div>
      </div>
    `;

    const openFloorLb = () => {
      const floorGallery = data.floors.map((f) => ({
        title: f.title,
        subtitle: `${f.sheetRef} · ${f.height}`,
        img: f.drawingImage,
        pdf: f.pdfLink
      }));
      const idx = data.floors.findIndex((f) => f.id === floor.id);
      openLightbox(floorGallery, idx);
    };

    document.getElementById('activeFloorDrawing')?.addEventListener('click', openFloorLb);
    document.getElementById('zoomFloorBtn')?.addEventListener('click', openFloorLb);
  }

  // 2. Structural Tabs & Schedule Tables
  const structuralTabBar = document.getElementById('structuralTabBar');
  const structuralStage = document.getElementById('structuralStage');

  function renderStructuralTabs() {
    structuralTabBar.innerHTML = data.structuralTabs
      .map(
        (t) => `
        <button type="button" class="tab-btn ${t.id === activeStructId ? 'active' : ''}"
          role="tab" aria-selected="${t.id === activeStructId}" data-struct="${esc(t.id)}">
          ${esc(t.label)}
        </button>`
      )
      .join('');

    structuralTabBar.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeStructId = btn.dataset.struct;
        renderStructuralTabs();
        renderStructuralStage();
      });
    });
  }

  function renderColumnAndFootingTables() {
    return `
      <div class="table-card" style="margin-bottom: 1.25rem;">
        <div class="table-card-head">
          <h4>Column Schedule (M25 · Fe-550)</h4>
          <span>12 Grid Columns + FC1 Floating Column</span>
        </div>
        <div class="table-scroll">
          <table class="spec-table">
            <thead>
              <tr>
                <th>Col</th>
                <th>Size</th>
                <th>Fdn → GF Roof</th>
                <th>GF → FF Roof</th>
                <th>FF → SF Roof</th>
                <th>SF → SHR / Termination</th>
              </tr>
            </thead>
            <tbody>
              ${data.columns
                .map(
                  (c) => `
                <tr>
                  <td class="mono"><strong>${esc(c.id)}</strong></td>
                  <td class="mono">${esc(c.size)}</td>
                  <td class="mono">${esc(c.fdnToGf)}</td>
                  <td class="mono">${esc(c.gfToFf)}</td>
                  <td class="mono">${esc(c.ffToSf)}</td>
                  <td>${esc(c.sfToShr)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="table-card">
        <div class="table-card-head">
          <h4>Footing Schedule (SBC 170 kN/m²)</h4>
          <span>Isolated F1–F5 · Combined CF1–CF3 · FB1 (21"×24")</span>
        </div>
        <div class="table-scroll">
          <table class="spec-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Size ('A' × 'B')</th>
                <th>Depth</th>
                <th>Reinforcement</th>
                <th>Application</th>
              </tr>
            </thead>
            <tbody>
              ${data.footings
                .map(
                  (f) => `
                <tr>
                  <td class="mono"><strong>${esc(f.type)}</strong></td>
                  <td class="mono">${esc(f.sizeA)} × ${esc(f.sizeB)}</td>
                  <td class="mono">${esc(f.depth)}</td>
                  <td class="mono">${esc(f.reinA)}</td>
                  <td>${esc(f.notes)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderPlinthTable() {
    return `
      <div class="table-card">
        <div class="table-card-head">
          <h4>Plinth Beam Schedule (PB1 – PB8)</h4>
          <span>26.03.2026 · M25 / Fe-550</span>
        </div>
        <div class="table-scroll">
          <table class="spec-table">
            <thead>
              <tr>
                <th>Beam</th>
                <th>Size</th>
                <th>Top Steel</th>
                <th>Bottom Steel</th>
                <th>Stirrups</th>
                <th>Zone / Role</th>
              </tr>
            </thead>
            <tbody>
              ${data.plinthBeams
                .map(
                  (p) => `
                <tr>
                  <td class="mono"><strong>${esc(p.mark)}</strong></td>
                  <td class="mono">${esc(p.size)}</td>
                  <td class="mono">${esc(p.topBars)}</td>
                  <td class="mono">${esc(p.btmBars)}</td>
                  <td class="mono">${esc(p.stirrups)}</td>
                  <td>${esc(p.notes)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderRoofSummaryCard(tab) {
    return `
      <div class="table-card">
        <div class="table-card-head">
          <h4>Key Engineering Highlights</h4>
          <span>${esc(tab.label)}</span>
        </div>
        <div style="padding: 1.25rem;">
          <ul class="highlights-list" style="font-size:0.92rem; line-height:1.65;">
            ${tab.notes.map((n) => `<li>${esc(n)}</li>`).join('')}
          </ul>
          <div style="margin-top: 1.25rem; padding-top: 1rem; border-top: 1px solid var(--border-light); font-size:0.84rem; color:var(--text-secondary);">
            Click any drawing sheet on the right to launch the zoomable blueprint inspector and inspect individual bar-bending callouts, spacing, and beam cross-sections.
          </div>
        </div>
      </div>
    `;
  }

  function renderStructuralStage() {
    const tab = data.structuralTabs.find((t) => t.id === activeStructId) || data.structuralTabs[0];

    let leftCol = '';
    if (tab.id === 'columns') {
      leftCol = renderColumnAndFootingTables() + `<div style="margin-top:1.25rem;">${renderRoofSummaryCard(tab)}</div>`;
    } else if (tab.id === 'plinth') {
      leftCol = renderPlinthTable() + `<div style="margin-top:1.25rem;">${renderRoofSummaryCard(tab)}</div>`;
    } else {
      leftCol = renderRoofSummaryCard(tab);
    }

    const rightCol = `
      <div class="struct-preview-stack">
        ${tab.sheets
          .map(
            (s, idx) => `
          <div class="mini-sheet-card" data-struct-sheet="${idx}">
            <img src="${esc(s.img)}" alt="${esc(s.title)}" loading="lazy" />
            <div>
              <h5>${esc(s.title)}</h5>
              <p>${esc(s.desc)}</p>
              <div style="margin-top:0.45rem; font-size:0.75rem; font-weight:600; color:var(--accent-blueprint);">
                Inspect Drawing Sheet →
              </div>
            </div>
          </div>`
          )
          .join('')}
      </div>
    `;

    structuralStage.innerHTML = `<div class="structural-split"><div>${leftCol}</div><div>${rightCol}</div></div>`;

    structuralStage.querySelectorAll('.mini-sheet-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.dataset.structSheet) || 0;
        const items = tab.sheets.map((s) => ({
          title: s.title,
          subtitle: `${tab.label} · ${s.desc}`,
          img: s.img,
          pdf: s.pdf
        }));
        openLightbox(items, idx);
      });
    });
  }

  // 3. Openings & Staircase
  function renderSpecs() {
    const openingsTable = document.getElementById('openingsTable');
    openingsTable.innerHTML = `
      <thead>
        <tr>
          <th>Mark</th>
          <th>Opening Description</th>
          <th>Dimensions (W × H)</th>
        </tr>
      </thead>
      <tbody>
        ${data.openings
          .map(
            (o) => `
          <tr>
            <td class="mono"><strong>${esc(o.mark)}</strong></td>
            <td>${esc(o.desc)}</td>
            <td class="mono">${esc(o.size)}</td>
          </tr>`
          )
          .join('')}
      </tbody>
    `;

    const stairTable = document.getElementById('staircaseTable');
    stairTable.innerHTML = `
      <thead>
        <tr>
          <th>Flight</th>
          <th>Type</th>
          <th>Riser</th>
          <th>Tread</th>
        </tr>
      </thead>
      <tbody>
        ${data.staircase
          .map(
            (s) => `
          <tr>
            <td>${esc(s.flight)}</td>
            <td>${esc(s.type)}</td>
            <td class="mono">${esc(s.riser)}</td>
            <td class="mono">${esc(s.tread)}</td>
          </tr>`
          )
          .join('')}
      </tbody>
    `;
  }

  // 4. Timeline
  function renderTimeline() {
    const grid = document.getElementById('timelineGrid');
    grid.innerHTML = data.timeline
      .map(
        (item) => `
        <div class="timeline-step">
          <div class="tl-date">${esc(item.date)}</div>
          <h5>${esc(item.title)}</h5>
          <p>${esc(item.desc)}</p>
        </div>`
      )
      .join('');
  }

  // 5. Complete Drawing Archive & PDFs
  const archiveCats = [
    { id: 'all', label: 'All Sheets (24)' },
    { id: 'arch', label: 'Floor Plans (4)' },
    { id: 'approval', label: 'Approval Set (3)' },
    { id: 'foundation', label: 'Columns & Footings (4)' },
    { id: 'plinth', label: 'Plinth (2)' },
    { id: 'gf-roof', label: 'GF Roof (4)' },
    { id: 'ff-roof', label: 'FF Roof (3)' },
    { id: 'sf-roof', label: 'SF Roof (4)' }
  ];

  const archiveFilterBar = document.getElementById('archiveFilterBar');
  const archiveGrid = document.getElementById('archiveGrid');

  function renderArchiveFilters() {
    archiveFilterBar.innerHTML = archiveCats
      .map(
        (c) => `
        <button type="button" class="tab-btn ${c.id === activeArchiveCat ? 'active' : ''}" data-cat="${esc(c.id)}">
          ${esc(c.label)}
        </button>`
      )
      .join('');

    archiveFilterBar.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeArchiveCat = btn.dataset.cat;
        renderArchiveFilters();
        renderArchiveGrid();
      });
    });
  }

  function renderArchiveGrid() {
    const filtered =
      activeArchiveCat === 'all'
        ? data.drawings
        : data.drawings.filter((d) => d.cat === activeArchiveCat);

    archiveGrid.innerHTML = filtered
      .map(
        (d, idx) => `
        <article class="sheet-card">
          <div class="sheet-thumb" data-archive-idx="${idx}" title="Click to zoom sheet">
            <img src="${esc(d.img)}" alt="${esc(d.title)}" loading="lazy" />
            <span class="sheet-cat-pill">${esc(d.catLabel)}</span>
          </div>
          <div class="sheet-body">
            <h4>${esc(d.title)}</h4>
            <p>${esc(d.desc)}</p>
            <div class="sheet-footer">
              <span class="sheet-date">${esc(d.date)}</span>
              <div class="sheet-actions">
                <button type="button" class="text-link" data-archive-idx="${idx}">Zoom</button>
                <a class="text-link" href="${esc(d.pdf)}" target="_blank" rel="noopener">PDF ↗</a>
              </div>
            </div>
          </div>
        </article>`
      )
      .join('');

    archiveGrid.querySelectorAll('[data-archive-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.archiveIdx) || 0;
        const items = filtered.map((d) => ({
          title: d.title,
          subtitle: `${d.catLabel} · ${d.date}`,
          img: d.img,
          pdf: d.pdf
        }));
        openLightbox(items, idx);
      });
    });
  }

  function renderPdfPackages() {
    const pdfGrid = document.getElementById('pdfGrid');
    pdfGrid.innerHTML = data.pdfPackages
      .map(
        (p) => `
        <a class="pdf-card" href="${esc(p.href)}" target="_blank" rel="noopener">
          <div>
            <strong>${esc(p.name)}</strong>
            <span>${esc(p.pages)}</span>
          </div>
          <span class="pdf-pill">PDF ↗</span>
        </a>`
      )
      .join('');
  }

  // Lightbox Logic
  const lightbox = document.getElementById('lightbox');
  const lbTitle = document.getElementById('lbTitle');
  const lbSubtitle = document.getElementById('lbSubtitle');
  const lbImage = document.getElementById('lbImage');
  const lbPdfLink = document.getElementById('lbPdfLink');

  function updateLightbox() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    zoomScale = 1;
    lbImage.style.transform = `scale(${zoomScale})`;
    lbImage.src = item.img;
    lbImage.alt = item.title;
    lbTitle.textContent = `${item.title} (${lightboxIndex + 1} / ${lightboxItems.length})`;
    lbSubtitle.textContent = item.subtitle;
    lbPdfLink.href = item.pdf || '#';
    document.getElementById('lbPrevBtn').disabled = lightboxItems.length <= 1;
    document.getElementById('lbNextBtn').disabled = lightboxItems.length <= 1;
  }

  function openLightbox(items, startIndex = 0) {
    lightboxItems = items;
    lightboxIndex = startIndex;
    updateLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function setZoom(next) {
    zoomScale = Math.min(3.2, Math.max(0.6, next));
    lbImage.style.transform = `scale(${zoomScale})`;
  }

  document.getElementById('lbCloseBtn')?.addEventListener('click', closeLightbox);
  document.getElementById('lbZoomInBtn')?.addEventListener('click', () => setZoom(zoomScale + 0.35));
  document.getElementById('lbZoomOutBtn')?.addEventListener('click', () => setZoom(zoomScale - 0.35));
  document.getElementById('lbZoomResetBtn')?.addEventListener('click', () => setZoom(1));
  document.getElementById('lbPrevBtn')?.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    updateLightbox();
  });
  document.getElementById('lbNextBtn')?.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    updateLightbox();
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.id === 'lbViewport') {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
      updateLightbox();
    }
    if (e.key === 'ArrowRight') {
      lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
      updateLightbox();
    }
    if (e.key === '+' || e.key === '=') setZoom(zoomScale + 0.35);
    if (e.key === '-') setZoom(zoomScale - 0.35);
  });

  // Boot
  renderElevationCarousel();
  renderFloorTabs();
  renderFloorDetail();
  renderStructuralTabs();
  renderStructuralStage();
  renderSpecs();
  renderTimeline();
  renderArchiveFilters();
  renderArchiveGrid();
  renderPdfPackages();
})();
