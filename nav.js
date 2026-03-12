// Pagination navigation for BeyondClassroom docs
const PAGES = [
  { file: 'index.html',        label: 'Overview' },
  { file: 'how-it-works.html', label: 'How It Works' },
  { file: 'architecture.html', label: 'Architecture' },
  { file: 'tech-stack.html',   label: 'Tech Stack' },
];

function currentPageIndex() {
  const path = location.pathname;
  const file = path.split('/').pop() || 'index.html';
  const idx = PAGES.findIndex(p => p.file === file);
  return idx === -1 ? 0 : idx;
}

function renderNav() {
  const idx = currentPageIndex();

  // Highlight active nav link
  document.querySelectorAll('.nav-links a').forEach((a, i) => {
    a.classList.toggle('active', i === idx);
  });

  // Render dots
  const dotsContainer = document.getElementById('page-dots');
  if (dotsContainer) {
    dotsContainer.innerHTML = PAGES.map((p, i) =>
      `<button class="dot${i === idx ? ' active' : ''}" onclick="location.href='${p.file}'" title="${p.label}"></button>`
    ).join('');
  }

  // Prev button
  const prevBtn = document.getElementById('btn-prev');
  if (prevBtn) {
    if (idx === 0) {
      prevBtn.classList.add('disabled');
    } else {
      prevBtn.href = PAGES[idx - 1].file;
      prevBtn.title = PAGES[idx - 1].label;
    }
  }

  // Next button
  const nextBtn = document.getElementById('btn-next');
  if (nextBtn) {
    if (idx === PAGES.length - 1) {
      nextBtn.classList.add('disabled');
    } else {
      nextBtn.href = PAGES[idx + 1].file;
      nextBtn.title = PAGES[idx + 1].label;
    }
  }

  // Page label
  const pageLabel = document.getElementById('page-label');
  if (pageLabel) {
    pageLabel.textContent = `${idx + 1} / ${PAGES.length}`;
  }
}

document.addEventListener('DOMContentLoaded', renderNav);
