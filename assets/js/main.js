document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  const backToTop = document.querySelector('.back-to-top');
  const homeFab = document.querySelector('.home-fab');

  if (menuToggle && sidebar && overlay) {
    const drawerQuery = window.matchMedia('(max-width: 900px)');
    const isOpen = () => sidebar.classList.contains('open');

    // Opening moves focus into the drawer; closing with Esc hands it back to the button.
    const setDrawer = (open, { returnFocus = false } = {}) => {
      sidebar.classList.toggle('open', open);
      overlay.classList.toggle('show', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      if (open) sidebar.querySelector('.sidebar-link')?.focus();
      else if (returnFocus) menuToggle.focus();
    };

    menuToggle.addEventListener('click', () => setDrawer(!isOpen()));
    overlay.addEventListener('click', () => setDrawer(false));

    sidebar.querySelectorAll('.sidebar-link').forEach(link => {
      link.addEventListener('click', () => setDrawer(false));
    });

    document.addEventListener('keydown', (e) => {
      // Leave Esc to the search dialog while it's open on top.
      if (e.key === 'Escape' && isOpen() && !document.querySelector('dialog[open]')) {
        setDrawer(false, { returnFocus: true });
      }
    });

    // Above 900px the sidebar is always shown, so drop any open drawer state.
    drawerQuery.addEventListener('change', (e) => {
      if (!e.matches && isOpen()) setDrawer(false);
    });
  }

  // Esc hides a showing Primer tooltip (WCAG 1.4.13) until the pointer leaves or focus moves.
  document.querySelectorAll('.tooltipped-w').forEach(el => {
    const reset = () => el.classList.remove('tooltip-dismissed');
    el.addEventListener('mouseleave', reset);
    el.addEventListener('blur', reset);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.tooltipped-w:hover, .tooltipped-w:focus-visible')
      .forEach(el => el.classList.add('tooltip-dismissed'));
  });

  const floatButtons = [homeFab, backToTop].filter(Boolean);
  if (floatButtons.length) {
    let shown = null;
    const update = () => {
      const show = window.scrollY > 400;
      if (show === shown) return;
      shown = show;
      floatButtons.forEach(btn => {
        btn.classList.toggle('visible', show);
        // Hidden buttons stay out of the tab order.
        if (show) btn.removeAttribute('tabindex');
        else btn.setAttribute('tabindex', '-1');
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      // Return keyboard focus to the top; preventScroll stops it cancelling the smooth scroll.
      document.querySelector('.header-logo')?.focus({ preventScroll: true });
    });
  }

  const getSlug = (path) => {
    const clean = path.replace(/index\.html?$/, '').replace(/\/+$/, '');
    const parts = clean.split('/').filter(Boolean);
    return parts.length ? parts[parts.length - 1] : '';
  };

  const currentSlug = getSlug(window.location.pathname);
  document.querySelectorAll('.sidebar-link').forEach(link => {
    const href = link.getAttribute('href');
    if (/^https?:\/\//.test(href)) return;
    if (getSlug(href) === currentSlug) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  initScrollRegions();
  initCodeRain();
  loadUmami();
});

// ---------- UMAMI (cookieless analytics) ----------
// The website ID is injected at deploy time from the UMAMI_WEBSITE_ID secret
// (see .github/workflows/deploy-pages.yml). The placeholder below is split when
// compared so the build-time replace never touches the guard string.
function loadUmami() {
  var id = "__UMAMI_WEBSITE_ID__";
  var unreplaced = "__UMAMI" + "_WEBSITE_ID__";
  if (!id || id === unreplaced) return; // not configured (local dev / secret unset)
  var s = document.createElement("script");
  s.defer = true;
  s.src = "https://cloud.umami.is/script.js";
  s.setAttribute("data-website-id", id);
  document.head.appendChild(s);
}

// ---------- SCROLL REGIONS ----------
// Wide tables and code blocks scroll sideways on narrow screens. Without a tab
// stop, someone who can't use a mouse or touch has no way to scroll them
// (WCAG 2.1.1). Only containers that actually overflow become focusable, so
// wide screens get no extra tab stops. Each is labelled after the nearest
// heading, so a screen reader says what has received focus. A ResizeObserver
// keeps this right as the window is resized or fonts load.
function initScrollRegions() {
  const regions = document.querySelectorAll('.main-content .table-wrap, .main-content pre');
  if (!regions.length || typeof ResizeObserver !== 'function') return;

  const headings = Array.from(document.querySelectorAll('.main-content :is(h1, h2, h3, h4)'))
    .filter(h => !h.closest('.page-toc, .card'));

  const baseLabel = (el) => {
    const kind = el.matches('pre') ? 'Code' : 'Table';
    const caption = el.querySelector('caption')?.textContent.trim();
    if (caption) return `${kind}: ${caption}`;
    let heading = '';
    for (const h of headings) {
      if (!(h.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) break;
      heading = h.textContent.replace(/\s+/g, ' ').trim();
    }
    return heading ? `${kind}: ${heading}` : kind;
  };

  // Two blocks under one heading would share a name, so number them: "(1 of 2)".
  const bases = new Map(Array.from(regions, el => [el, baseLabel(el)]));
  const totals = {};
  bases.forEach(b => { totals[b] = (totals[b] || 0) + 1; });
  const seen = {};
  const labels = new Map();
  bases.forEach((b, el) => {
    seen[b] = (seen[b] || 0) + 1;
    labels.set(el, totals[b] > 1 ? `${b} (${seen[b]} of ${totals[b]})` : b);
  });
  const label = (el) => labels.get(el);

  const update = (el) => {
    const scrolls = el.scrollWidth > el.clientWidth + 1;
    const managed = 'scrollRegion' in el.dataset;
    if (scrolls && !managed && !el.hasAttribute('tabindex')) {
      el.dataset.scrollRegion = '';
      el.tabIndex = 0;
      el.setAttribute('role', 'region');
      el.setAttribute('aria-label', label(el));
    } else if (!scrolls && managed) {
      delete el.dataset.scrollRegion;
      el.removeAttribute('tabindex');
      el.removeAttribute('role');
      el.removeAttribute('aria-label');
    }
  };

  // Check once now, then again whenever a container changes size.
  regions.forEach(update);
  const observer = new ResizeObserver(entries => entries.forEach(entry => update(entry.target)));
  regions.forEach(el => observer.observe(el));
}

function initCodeRain() {
  const container = document.querySelector('.code-rain');
  if (!container) return;

  const symbols = ['{', '}', '(', ')', ';', '//', '/*', '*/', '=>', '===',
    'if', 'else', 'const', 'let', 'return', 'function', 'async', 'await',
    'import', 'export', 'class', 'git', 'push', 'pull', 'merge', 'commit',
    'copilot', 'AI', 'prompt', '[]', '<>', '&&', '||', '...', 'true', 'null',
    '#', '##', '```', 'npm', 'node', 'def', 'self', 'print', 'lambda'];

  const columns = Math.floor(window.innerWidth / 40);

  for (let i = 0; i < columns; i++) {
    const col = document.createElement('div');
    col.style.cssText = `
      position: absolute;
      top: ${-Math.random() * 100}%;
      left: ${(i / columns) * 100}%;
      writing-mode: vertical-rl;
      animation: rain ${15 + Math.random() * 20}s linear infinite;
      animation-delay: ${-Math.random() * 20}s;
    `;

    const count = 8 + Math.floor(Math.random() * 12);
    for (let j = 0; j < count; j++) {
      const span = document.createElement('span');
      span.textContent = symbols[Math.floor(Math.random() * symbols.length)] + ' ';
      col.appendChild(span);
    }
    container.appendChild(col);
  }

  if (!document.querySelector('#rain-keyframes')) {
    const style = document.createElement('style');
    style.id = 'rain-keyframes';
    style.textContent = `@keyframes rain { 0% { transform: translateY(-100%); } 100% { transform: translateY(100vh); } }`;
    document.head.appendChild(style);
  }
}
