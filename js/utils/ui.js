/**
 * IQRA — Shared UI Components, Icons, Navigation Shell & Free Download Engine
 */
import {
  getTheme,
  setTheme,
  getSavedBooks,
  isBookSaved,
  toggleSavedBook,
  recordDownload
} from './storage.js';
import { getBookById } from '../data/catalog.js';
import { askBeforeDownload } from './downloadGate.js';

export const ICONS = {
  logo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M12 7a3 3 0 0 0-2 5.2A3.4 3.4 0 0 1 12 7Z"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9.5 9-7 9 7V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>`,
  library: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19v20H6.5a2.5 2.5 0 0 1 0-5H19"/><path d="M8 7h6"/></svg>`,
  saved: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
  savedFill: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
  info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z"/></svg>`,
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>`,
  list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  feather: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>`,
  orbit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>`,
  audio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`
};

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function initTheme() {
  const current = getTheme();
  document.documentElement.setAttribute('data-theme', current);
  return current;
}

export function renderAppShell(activePage) {
  initTheme();
  const savedCount = getSavedBooks().length;

  const headerHost = document.getElementById('site-header');
  if (headerHost) {
    headerHost.className = 'site-header';
    headerHost.innerHTML = `
      <div class="container site-header__inner">
        <a href="index.html" class="brand" aria-label="IQRA Free Library Home">
          <span class="brand__mark" aria-hidden="true">${ICONS.logo}</span>
          <span class="brand__text">
            <span class="brand__name">IQRA</span>
            <span class="brand__sub">Free E-Library</span>
          </span>
        </a>

        <nav class="desktop-nav" aria-label="Main navigation">
          <a class="desktop-nav__link" href="index.html" ${activePage === 'home' ? 'aria-current="page"' : ''}>Home</a>
          <a class="desktop-nav__link" href="library.html" ${activePage === 'library' ? 'aria-current="page"' : ''}>Library</a>
          <a class="desktop-nav__link" href="saved.html" ${activePage === 'saved' ? 'aria-current="page"' : ''}>My Shelf ${savedCount ? `(${savedCount})` : ''}</a>
          <a class="desktop-nav__link" href="about.html" ${activePage === 'about' ? 'aria-current="page"' : ''}>About</a>
        </nav>

        <div class="header-actions">
          <a href="library.html" class="icon-btn" aria-label="Search books" id="header-search-btn">${ICONS.search}</a>
          <button type="button" class="icon-btn" id="theme-toggle" aria-label="Toggle light and dark theme">
            ${getTheme() === 'light' ? ICONS.moon : ICONS.sun}
          </button>
        </div>
      </div>
    `;

    headerHost.querySelector('#theme-toggle')?.addEventListener('click', () => {
      const next = getTheme() === 'light' ? 'dark' : 'light';
      setTheme(next);
      const btn = headerHost.querySelector('#theme-toggle');
      if (btn) btn.innerHTML = next === 'light' ? ICONS.moon : ICONS.sun;
      showToast(next === 'light' ? 'Paper light mode enabled' : 'Obsidian dark mode enabled');
    });
  }

  const mobileHost = document.getElementById('mobile-nav');
  if (mobileHost) {
    mobileHost.className = 'mobile-nav';
    mobileHost.setAttribute('aria-label', 'Mobile navigation');
    mobileHost.innerHTML = `
      <a href="index.html" class="mobile-nav__item" ${activePage === 'home' ? 'aria-current="page"' : ''}>
        ${ICONS.home}<span>Home</span>
      </a>
      <a href="library.html" class="mobile-nav__item" ${activePage === 'library' ? 'aria-current="page"' : ''}>
        ${ICONS.library}<span>Library</span>
      </a>
      <a href="saved.html" class="mobile-nav__item" ${activePage === 'saved' ? 'aria-current="page"' : ''}>
        ${ICONS.saved}<span>Shelf</span>
        <span class="nav-badge" id="mobile-saved-badge" ${savedCount ? '' : 'hidden'}>${savedCount}</span>
      </a>
      <a href="about.html" class="mobile-nav__item" ${activePage === 'about' ? 'aria-current="page"' : ''}>
        ${ICONS.info}<span>About</span>
      </a>
    `;
  }

  const footerHost = document.getElementById('site-footer');
  if (footerHost) {
    footerHost.className = 'site-footer';
    footerHost.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="brand" style="margin-bottom:0.85rem">
              <span class="brand__mark" aria-hidden="true">${ICONS.logo}</span>
              <span class="brand__text">
                <span class="brand__name">IQRA</span>
                <span class="brand__sub">Free Knowledge Universe</span>
              </span>
            </a>
            <p class="footer-copy">
              Every book in IQRA is completely free to download and keep —
              no accounts, no paywalls, and fast multi-page performance crafted for mobile readers.
            </p>
          </div>
          <div>
            <h3 class="footer-heading">Explore Pages</h3>
            <ul class="footer-links">
              <li><a href="index.html">Home Sanctuary</a></li>
              <li><a href="library.html">Full Library Catalog</a></li>
              <li><a href="saved.html">My Shelf & Highlights</a></li>
              <li><a href="about.html">About & Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-heading">Connect</h3>
            <ul class="footer-links">
              <li><a href="mailto:shaikjahashahmed9@gmail.com">shaikjahashahmed9@gmail.com</a></li>
              <li><a href="tel:+918639917686">+91 8639917686</a></li>
              <li><a href="https://instagram.com/codewithahmed0309" target="_blank" rel="noopener">Instagram · @codewithahmed0309</a></li>
              <li><a href="https://github.com/shaikjahash0309" target="_blank" rel="noopener">GitHub · shaikjahash0309</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 IQRA E-Library · 100% Free & Open Access</span>
          <span>Built with fast multi-page architecture</span>
        </div>
      </div>
    `;
  }

  window.addEventListener('iqra:saved-change', (e) => {
    const count = e.detail?.count ?? getSavedBooks().length;
    const badge = document.getElementById('mobile-saved-badge');
    if (badge) {
      badge.textContent = String(count);
      badge.hidden = count === 0;
    }
    const navLink = headerHost?.querySelector('.desktop-nav a[href="saved.html"]');
    if (navLink) navLink.textContent = count ? `My Shelf (${count})` : 'My Shelf';
  });

  registerSW();
}

export function createBookCard(book, { eager = false } = {}) {
  const saved = isBookSaved(book.id);
  const loadingAttr = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy" decoding="async"';

  return `
    <article class="book-card" data-book-id="${escapeHtml(book.id)}">
      <div class="book-card__media">
        <a href="book.html?id=${encodeURIComponent(book.id)}" aria-label="View details for ${escapeHtml(book.title)}">
          <img class="book-card__cover" src="${escapeHtml(book.cover)}" alt="${escapeHtml(book.title)} cover" width="560" height="840" ${loadingAttr}>
        </a>
        <div class="book-card__top-bar">
          <span class="free-tag">Free</span>
          <button
            type="button"
            class="book-card__save"
            data-save-id="${escapeHtml(book.id)}"
            aria-pressed="${saved}"
            aria-label="${saved ? 'Remove from shelf' : 'Save to shelf'}"
          >${saved ? ICONS.savedFill : ICONS.saved}</button>
        </div>
      </div>
      <div class="book-card__body">
        <a href="book.html?id=${encodeURIComponent(book.id)}" class="book-card__title">${escapeHtml(book.title)}</a>
        <p class="book-card__author">${escapeHtml(book.author)}</p>
        <div class="book-card__meta">
          <span class="cat-tag">${escapeHtml(book.category)}</span>
          <span class="rating">${ICONS.star}<span>${book.rating.toFixed(1)}</span></span>
        </div>
        <div class="book-card__actions">
          <button type="button" class="btn btn--primary btn--sm" style="flex:1" data-download-id="${escapeHtml(book.id)}" aria-label="Download ${escapeHtml(book.title)} free">
            ${ICONS.download}<span>Download</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

export function bindCardInteractions(container) {
  if (!container) return;
  container.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-save-id]');
    if (saveBtn) {
      e.preventDefault();
      const id = saveBtn.dataset.saveId;
      const nowSaved = toggleSavedBook(id);
      saveBtn.setAttribute('aria-pressed', String(nowSaved));
      saveBtn.setAttribute('aria-label', nowSaved ? 'Remove from shelf' : 'Save to shelf');
      saveBtn.innerHTML = nowSaved ? ICONS.savedFill : ICONS.saved;
      showToast(nowSaved ? 'Saved to My Shelf' : 'Removed from My Shelf', nowSaved ? 'success' : 'info');
      return;
    }

    const dlBtn = e.target.closest('[data-download-id]');
    if (dlBtn) {
      e.preventDefault();
      downloadBookFree(dlBtn.dataset.downloadId);
    }
  });
}

export function downloadBookFree(bookId) {
  const book = getBookById(bookId);
  if (!book) return;
  askBeforeDownload(book, () => startDownload(book));
}

function startDownload(book) {
  recordDownload(book.id, book.title);

  const a = document.createElement('a');
  a.href = book.downloadUrl;
  a.download = book.downloadUrl.split('/').pop();
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast(`Downloading "${book.title}"`, 'success');
}

export function showToast(message, type = 'info') {
  let wrap = document.querySelector('.toast-container');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.className = 'toast-container';
    wrap.setAttribute('aria-live', 'polite');
    document.body.appendChild(wrap);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  wrap.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('toast--show'));
  setTimeout(() => {
    toast.classList.remove('toast--show');
    setTimeout(() => toast.remove(), 260);
  }, 2600);
}

export function formatRelativeDate(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(ts).toLocaleDateString();
}

function registerSW() {
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}
