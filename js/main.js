/**
 * Main Application Orchestrator
 */
import { PORTFOLIO_DATA } from './config.js';
import { initTheme } from './theme.js';
import { initNavigation } from './navigation.js';
import { initModal } from './modal.js';
import { initTerminal } from './terminal.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Core Subsystems
  initTheme();
  initNavigation();
  initModal();
  initTerminal();

  // 2. Initialize Visual Animations & Observers
  initTypingEffect();
  initCounterAnimations();
  initScrollReveal();
  initParticleCanvas();
  initProjectFilters();
  initEmailCopyHelper();
});

/* ── Typing Effect in Hero ── */
function initTypingEffect() {
  const typedEl = document.getElementById('typedText');
  if (!typedEl) return;

  const strings = [
    'AI-Native Engineering & LLMs',
    'Laravel 12 & Clean APIs RESTful',
    'Flutter Móvil (BLoC & Maps)',
    'Facturación SUNAT & Pasarelas'
  ];

  let strIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function tick() {
    const current = strings[strIdx];

    if (!isDeleting) {
      typedEl.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        isDeleting = true;
        setTimeout(tick, 2200);
        return;
      }
    } else {
      typedEl.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        strIdx = (strIdx + 1) % strings.length;
      }
    }

    setTimeout(tick, isDeleting ? 30 : 65);
  }

  setTimeout(tick, 1000);
}

/* ── Animated Counters with Easing ── */
function initCounterAnimations() {
  const statNumbers = document.querySelectorAll('.hero-stat-num');
  if (!statNumbers.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const targetVal = parseInt(el.dataset.target, 10) || 0;
        const suffix = el.dataset.suffix || '';
        const duration = 1600;
        const startTime = performance.now();

        function step(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const currentVal = Math.round(targetVal * eased);
          el.textContent = `${currentVal}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = `${targetVal}${suffix}`;
          }
        }

        requestAnimationFrame(step);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  statNumbers.forEach((el) => observer.observe(el));
}

/* ── Scroll Reveal Intersection Observer ── */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-scale');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach((el) => observer.observe(el));
}

/* ── Particle Field Canvas ── */
function initParticleCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationId;
  let particles = [];

  function resize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.alpha = Math.random() * 0.5 + 0.15;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }

    draw() {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      ctx.fillStyle = isLight
        ? `rgba(37, 99, 235, ${this.alpha * 0.6})`
        : `rgba(59, 130, 246, ${this.alpha})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const particleCount = Math.min(Math.floor(window.innerWidth / 30), 40);
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 100) {
          const isLight = document.documentElement.getAttribute('data-theme') === 'light';
          const linkAlpha = (1 - dist / 100) * (isLight ? 0.08 : 0.15);
          ctx.strokeStyle = isLight
            ? `rgba(37, 99, 235, ${linkAlpha})`
            : `rgba(59, 130, 246, ${linkAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    animationId = requestAnimationFrame(animate);
  }

  animate();
}

/* ── Project Category Filter Tabs ── */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-category]');

  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.classList.add('reveal');
          setTimeout(() => card.classList.add('visible'), 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ── Email Copy Helper ── */
function initEmailCopyHelper() {
  const copyBtn = document.getElementById('copyEmailBtn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      const originalText = copyBtn.innerHTML;
      copyBtn.innerHTML = `<span class="iconify" data-icon="lucide:check" style="color:var(--emerald);"></span> Copiado al portapapeles!`;
      setTimeout(() => {
        copyBtn.innerHTML = originalText;
      }, 2500);
    } catch (err) {
      console.warn('No se pudo copiar automáticamente:', err);
    }
  });
}
