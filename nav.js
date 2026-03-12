// ── Navigation + scroll animations ──────────────────────────────

const PAGES = [
  { file: 'index.html',        label: 'Overview' },
  { file: 'how-it-works.html', label: 'How It Works' },
  { file: 'architecture.html', label: 'Architecture' },
  { file: 'tech-stack.html',   label: 'Tech Stack' },
];

function currentPageIndex() {
  const file = location.pathname.split('/').pop() || 'index.html';
  const idx  = PAGES.findIndex(p => p.file === file);
  return idx === -1 ? 0 : idx;
}

// ── Navbar ───────────────────────────────────────────────────────
function initNav() {
  const idx = currentPageIndex();

  // Active nav link
  document.querySelectorAll('.nav-links a').forEach((a, i) => {
    a.classList.toggle('active', i === idx);
  });

  // Navbar shadow on scroll
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });
}

// ── Pagination footer ────────────────────────────────────────────
function initPagination() {
  const idx = currentPageIndex();

  // Dots
  const dotsEl = document.getElementById('page-dots');
  if (dotsEl) {
    dotsEl.innerHTML = PAGES.map((p, i) =>
      `<button class="dot${i === idx ? ' active' : ''}" onclick="location.href='${p.file}'" title="Page ${i+1}: ${p.label}"></button>`
    ).join('');
  }

  // Label
  const labelEl = document.getElementById('page-label');
  if (labelEl) labelEl.textContent = `${idx + 1} / ${PAGES.length}`;

  // Prev
  const prevBtn = document.getElementById('btn-prev');
  if (prevBtn && idx > 0) {
    prevBtn.href = PAGES[idx - 1].file;
    prevBtn.title = PAGES[idx - 1].label;
    prevBtn.classList.remove('disabled');
  }

  // Next
  const nextBtn = document.getElementById('btn-next');
  if (nextBtn && idx < PAGES.length - 1) {
    nextBtn.href = PAGES[idx + 1].file;
    nextBtn.title = PAGES[idx + 1].label;
    nextBtn.classList.remove('disabled');
  }
}

// ── Scroll-reveal animations ─────────────────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => observer.observe(el));
}

// ── Animated number counters ─────────────────────────────────────
function animateCounter(el, target, suffix = '') {
  const duration = 1400;
  const start    = performance.now();
  const isFloat  = target % 1 !== 0;

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value    = eased * target;
    el.textContent = (isFloat ? value.toFixed(1) : Math.round(value)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseFloat(e.target.dataset.count);
        const suffix = e.target.dataset.suffix || '';
        animateCounter(e.target, target, suffix);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ── Flow diagram step highlight ──────────────────────────────────
function initFlowHighlight() {
  document.querySelectorAll('.flow-box').forEach(box => {
    box.addEventListener('mouseenter', () => {
      document.querySelectorAll('.flow-arrow').forEach(a => {
        a.style.animationPlayState = 'paused';
      });
    });
    box.addEventListener('mouseleave', () => {
      document.querySelectorAll('.flow-arrow').forEach(a => {
        a.style.animationPlayState = 'running';
      });
    });
  });
}

// ── Init ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initPagination();
  initReveal();
  initCounters();
  initFlowHighlight();
});
