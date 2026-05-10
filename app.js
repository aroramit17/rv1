// Milepost — interactions

// Reveal: animate above-the-fold immediately, lazily reveal the rest on scroll.
// Failsafe: anything not yet revealed after 800ms gets marked visible so static
// renders (e.g. screenshot tools) never end up with hidden content.
const reveals = document.querySelectorAll('.reveal, .reveal-stagger');
const vh = window.innerHeight || 800;

reveals.forEach((el, i) => {
  const top = el.getBoundingClientRect().top;
  if (top < vh * 1.1) {
    // Above or just below the fold — animate immediately with a tiny stagger.
    setTimeout(() => el.classList.add('in'), Math.min(i * 60, 350));
  }
});

const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  }
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

reveals.forEach(el => { if (!el.classList.contains('in')) io.observe(el); });

// Failsafe: ensure no element is permanently hidden if observer never fires.
setTimeout(() => {
  reveals.forEach(el => el.classList.add('in'));
}, 800);

// Mobile drawer
const drawer = document.getElementById('drawer');
const open = document.getElementById('menuOpen');
const close = document.getElementById('menuClose');
if (open && drawer) open.addEventListener('click', () => drawer.classList.add('open'));
if (close && drawer) close.addEventListener('click', () => drawer.classList.remove('open'));

// Search tabs
document.querySelectorAll('.search-tabs').forEach(tabs => {
  tabs.querySelectorAll('.search-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
});

// Filter pills (single-select within group)
document.querySelectorAll('.filter-pills').forEach(group => {
  group.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      group.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });
});

// Mobile filter toggle on search page
const filterToggle = document.getElementById('filterToggle');
const filtersEl = document.getElementById('filters');
if (filterToggle && filtersEl) {
  filterToggle.addEventListener('click', () => {
    filtersEl.classList.toggle('open');
    filtersEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

// Heart toggle
document.querySelectorAll('.listing-card__heart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    btn.classList.toggle('active');
    const path = btn.querySelector('path');
    if (btn.classList.contains('active')) {
      btn.style.color = 'var(--amber-500)';
      if (path) path.setAttribute('fill', 'currentColor');
    } else {
      btn.style.color = '';
      if (path) path.setAttribute('fill', 'none');
    }
  });
});

// Active filter chips remove
document.querySelectorAll('.active-filter button').forEach(b => {
  b.addEventListener('click', (e) => {
    e.preventDefault();
    b.parentElement.style.transition = 'opacity .2s ease, transform .2s ease';
    b.parentElement.style.opacity = '0';
    b.parentElement.style.transform = 'scale(0.92)';
    setTimeout(() => b.parentElement.remove(), 180);
  });
});

// Image fallback: if Unsplash images fail, show gradient with type label
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
    const parent = img.parentElement;
    img.style.display = 'none';
    if (parent && !parent.querySelector('.img-fallback')) {
      const fb = document.createElement('div');
      fb.className = 'img-fallback';
      fb.style.cssText = `
        position: absolute; inset: 0;
        display: flex; align-items: center; justify-content: center;
        background: linear-gradient(135deg, #245d44, #0e2a1f 60%, #c84a1c);
        color: rgba(244,237,224,0.9);
        font-family: 'Geist Mono', monospace;
        font-size: 11px;
        letter-spacing: 0.18em;
        text-transform: uppercase;
      `;
      fb.textContent = '◐ Milepost';
      parent.style.position = parent.style.position || 'relative';
      parent.appendChild(fb);
    }
  });
});

// Smooth scroll for in-page anchors
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length > 1 && document.querySelector(id)) {
      e.preventDefault();
      document.querySelector(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
