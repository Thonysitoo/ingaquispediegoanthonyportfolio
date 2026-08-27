/**
 * Interactive Modal System (Project Carousel, Slides & Certificate HD Zoom Viewer)
 */
import { PORTFOLIO_DATA } from './config.js';

let activeProject = null;
let activeIndex = 0;

function createPlaceholderSvg(text) {
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><rect fill="%230b1120" width="800" height="500" rx="12"/><rect fill="none" stroke="%233b82f6" stroke-width="2" stroke-dasharray="6,6" x="20" y="20" width="760" height="460" rx="8"/><text x="400" y="240" font-family="system-ui, sans-serif" font-size="32" font-weight="bold" fill="%2360a5fa" text-anchor="middle">🚀 ${encodeURIComponent(text)}</text><text x="400" y="280" font-family="system-ui, sans-serif" font-size="16" fill="%2394a3b8" text-anchor="middle">Captura de pantalla de la arquitectura / módulo</text></svg>`;
}

export function initModal() {
  const modalOverlay = document.getElementById('modalOverlay');
  const modalDialog = document.getElementById('modalDialog');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  if (!modalOverlay) return;

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
    activeProject = null;
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  document.addEventListener('keydown', (e) => {
    if (!modalOverlay.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') navigateModal(1);
    if (e.key === 'ArrowLeft') navigateModal(-1);
  });

  // Export functions to global scope for onclick triggers
  window.openProjectModal = (projectId) => {
    const project = PORTFOLIO_DATA.projects[projectId];
    if (!project) return;

    activeProject = project;
    activeIndex = 0;
    document.body.style.overflow = 'hidden';

    document.getElementById('modalCategoryBadge').textContent = project.categoryLabel || 'Proyecto';
    document.getElementById('modalProjectTitle').textContent = project.title;

    const modalBody = document.getElementById('modalBodyContent');
    if (project.type === 'carousel') {
      renderCarousel(project, modalBody);
    } else if (project.type === 'slides') {
      renderSlides(project, modalBody);
    }

    modalOverlay.classList.add('open');
  };

  window.openCertificateModal = (certId) => {
    const cert = PORTFOLIO_DATA.certificates.find((c) => c.id === certId);
    if (!cert) return;

    document.body.style.overflow = 'hidden';
    document.getElementById('modalCategoryBadge').textContent = 'Certificación Oficial';
    document.getElementById('modalProjectTitle').textContent = `${cert.title} — ${cert.issuer}`;

    const modalBody = document.getElementById('modalBodyContent');
    modalBody.innerHTML = `
      <div class="modal-carousel-stage" style="min-height:480px; flex-direction:column; gap:1.25rem;">
        <img 
          src="${cert.image}" 
          alt="${cert.title}" 
          class="modal-stage-image" 
          style="max-height:70vh; box-shadow: 0 15px 40px rgba(0,0,0,0.5);"
          onerror="this.src='${createPlaceholderSvg(cert.title)}'"
        />
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap; justify-content:center;">
          ${cert.tags.map(t => `<span class="tech-pill">${t}</span>`).join('')}
        </div>
      </div>
    `;

    modalOverlay.classList.add('open');
  };

  window.closeModal = closeModal;
}

function renderCarousel(project, container) {
  const images = project.modalImages || [];
  const currentImg = images[activeIndex];
  const placeholder = createPlaceholderSvg(currentImg ? currentImg.alt : project.title);

  container.innerHTML = `
    <div class="modal-carousel-stage">
      <button class="carousel-nav-arrow prev" onclick="window.carouselNav(-1)" aria-label="Anterior">
        <span class="iconify" data-icon="lucide:chevron-left"></span>
      </button>
      <div id="carouselImgWrapper" style="display:flex; flex-direction:column; align-items:center; gap:0.75rem;">
        <img 
          id="modalStageImg"
          src="${currentImg ? currentImg.src : placeholder}" 
          alt="${currentImg ? currentImg.alt : project.title}" 
          class="modal-stage-image"
          onerror="this.src='${placeholder}'"
        />
        <p id="modalImgCaption" style="font-size:0.85rem; color:var(--text-secondary); text-align:center;">
          ${currentImg ? currentImg.alt : ''}
        </p>
      </div>
      <button class="carousel-nav-arrow next" onclick="window.carouselNav(1)" aria-label="Siguiente">
        <span class="iconify" data-icon="lucide:chevron-right"></span>
      </button>
    </div>
    <div class="modal-carousel-dots">
      ${images.map((_, i) => `<button class="carousel-dot-btn ${i === activeIndex ? 'active' : ''}" onclick="window.carouselGoTo(${i})"></button>`).join('')}
      <span style="font-size:0.8rem; color:var(--text-muted); margin-left:auto; font-weight:600;" id="carouselCounterText">
        ${activeIndex + 1} / ${images.length}
      </span>
    </div>
  `;

  window.carouselNav = (dir) => {
    if (!activeProject || !activeProject.modalImages) return;
    const total = activeProject.modalImages.length;
    activeIndex = (activeIndex + dir + total) % total;
    updateCarouselUI();
  };

  window.carouselGoTo = (idx) => {
    if (!activeProject || !activeProject.modalImages) return;
    activeIndex = idx;
    updateCarouselUI();
  };
}

function updateCarouselUI() {
  if (!activeProject || !activeProject.modalImages) return;
  const currentImg = activeProject.modalImages[activeIndex];
  const imgElem = document.getElementById('modalStageImg');
  const captionElem = document.getElementById('modalImgCaption');
  const counterElem = document.getElementById('carouselCounterText');
  const placeholder = createPlaceholderSvg(currentImg.alt);

  if (imgElem) {
    imgElem.style.opacity = '0';
    imgElem.style.transform = 'scale(0.98)';
    setTimeout(() => {
      imgElem.src = currentImg.src;
      imgElem.onerror = () => { imgElem.src = placeholder; };
      imgElem.alt = currentImg.alt;
      imgElem.style.opacity = '1';
      imgElem.style.transform = 'scale(1)';
    }, 150);
  }

  if (captionElem) captionElem.textContent = currentImg.alt;
  if (counterElem) counterElem.textContent = `${activeIndex + 1} / ${activeProject.modalImages.length}`;

  document.querySelectorAll('.carousel-dot-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === activeIndex);
  });
}

function renderSlides(project, container) {
  const slides = project.slides || [];
  const slide = slides[activeIndex];
  const placeholder = createPlaceholderSvg(slide ? slide.title : project.title);

  container.innerHTML = `
    <div class="slide-view-container">
      ${slide.image ? `
        <div style="margin-bottom:1.5rem; border-radius:var(--radius-sm); overflow:hidden; border:1px solid var(--border);">
          <img src="${slide.image}" alt="${slide.title}" style="width:100%; height:auto;" onerror="this.src='${placeholder}'" />
        </div>
      ` : ''}
      <div style="display:flex; align-items:center; gap:0.5rem; color:var(--accent); font-size:0.75rem; font-weight:700; text-transform:uppercase; margin-bottom:0.5rem;">
        <span>Módulo ${activeIndex + 1} de ${slides.length}</span>
      </div>
      <h3>${slide.title}</h3>
      <div style="color:var(--text-secondary); line-height:1.75; font-size:0.95rem;">
        ${slide.content}
      </div>
    </div>
    <div class="modal-carousel-dots" style="justify-content:space-between;">
      <button class="btn btn-secondary btn-sm" onclick="window.slideStep(-1)" ${activeIndex === 0 ? 'disabled style="opacity:0.35;pointer-events:none;"' : ''}>
        <span class="iconify" data-icon="lucide:arrow-left"></span> Anterior
      </button>
      <span style="font-size:0.8rem; color:var(--text-muted); font-weight:600;">
        ${activeIndex + 1} / ${slides.length}
      </span>
      <button class="btn btn-primary btn-sm" onclick="window.slideStep(1)" ${activeIndex === slides.length - 1 ? 'disabled style="opacity:0.35;pointer-events:none;"' : ''}>
        Siguiente <span class="iconify" data-icon="lucide:arrow-right"></span>
      </button>
    </div>
  `;

  window.slideStep = (dir) => {
    if (!activeProject || !activeProject.slides) return;
    const nextIdx = activeIndex + dir;
    if (nextIdx >= 0 && nextIdx < activeProject.slides.length) {
      activeIndex = nextIdx;
      renderSlides(activeProject, container);
    }
  };
}

function navigateModal(dir) {
  if (!activeProject) return;
  if (activeProject.type === 'carousel') window.carouselNav(dir);
  if (activeProject.type === 'slides') window.slideStep(dir);
}
