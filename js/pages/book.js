/**
 * IQRA — Book Details Page Logic
 */
import { getBookById, getRelatedBooks } from '../data/catalog.js';
import {
  isBookSaved,
  toggleSavedBook,
  recordRecentBook,
} from '../utils/storage.js';
import {
  renderAppShell,
  createBookCard,
  bindCardInteractions,
  downloadBookFree,
  showToast,
  ICONS,
  escapeHtml
} from '../utils/ui.js';

renderAppShell('library');

const params = new URLSearchParams(location.search);
const book = getBookById(params.get('id'));
if (book) {
  recordRecentBook(book.id);
  document.title = `${book.title} — IQRA Free E-Library`;
  renderDetails(book);
}

function renderDetails(b) {
  const saved = isBookSaved(b.id);

  const crumbEl = document.getElementById('book-breadcrumb');
  if (crumbEl) {
    crumbEl.innerHTML = `
      <a href="index.html">Home</a> <span>/</span>
      <a href="library.html?category=${encodeURIComponent(b.category)}">${escapeHtml(b.category)}</a> <span>/</span>
      <span>${escapeHtml(b.title)}</span>
    `;
  }

  const root = document.getElementById('book-detail-root');
  if (root) {
    root.innerHTML = `
      <div class="book-detail__cover-wrap">
        <img class="book-detail__cover" src="${escapeHtml(b.cover)}" alt="${escapeHtml(b.title)} cover" width="560" height="840" loading="eager">
      </div>
      <div>
        <div class="book-detail__tags">
          <span class="free-tag">100% Free Forever</span>
          <span class="cat-tag">${escapeHtml(b.category)}</span>
          ${(b.tags || []).map(t => `<span class="cat-tag" style="background:var(--bg-surface-2);color:var(--text-secondary)">${escapeHtml(t)}</span>`).join('')}
        </div>
        <h1 class="book-detail__title">${escapeHtml(b.title)}</h1>
        <p class="book-detail__author">by ${escapeHtml(b.author)}</p>

        <div class="spec-row">
          <div class="spec-box">
            <div class="spec-box__label">Rating</div>
            <div class="spec-box__value" style="color:var(--accent-gold)">★ ${b.rating.toFixed(1)}</div>
          </div>
          <div class="spec-box">
            <div class="spec-box__label">Length</div>
            <div class="spec-box__value">${b.pages} pages</div>
          </div>
          <div class="spec-box">
            <div class="spec-box__label">Language</div>
            <div class="spec-box__value">${escapeHtml(b.language)}</div>
          </div>
        </div>

        <div class="book-detail__cta">
          <button type="button" class="btn btn--primary" id="detail-download-btn">
            ${ICONS.download}<span>${escapeHtml(b.downloadLabel || 'Download Free')}</span>
          </button>
          <button type="button" class="btn btn--secondary" id="detail-save-btn" aria-pressed="${saved}">
            ${saved ? ICONS.savedFill : ICONS.saved}<span>${saved ? 'Saved' : 'Save'}</span>
          </button>
          <button type="button" class="btn btn--ghost" id="detail-share-btn" aria-label="Share this book">
            ${ICONS.share}<span>Share</span>
          </button>
        </div>

        <p class="book-detail__desc">${escapeHtml(b.description)}</p>
      </div>
    `;

    document.getElementById('detail-download-btn')?.addEventListener('click', () => downloadBookFree(b.id));
    document.getElementById('detail-save-btn')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const nowSaved = toggleSavedBook(b.id);
      btn.setAttribute('aria-pressed', String(nowSaved));
      btn.innerHTML = `${nowSaved ? ICONS.savedFill : ICONS.saved}<span>${nowSaved ? 'Saved' : 'Save'}</span>`;
      showToast(nowSaved ? 'Saved to My Shelf' : 'Removed from My Shelf', nowSaved ? 'success' : 'info');
    });
    document.getElementById('detail-share-btn')?.addEventListener('click', async () => {
      const shareData = { title: b.title, text: `Download "${b.title}" free from IQRA E-Library`, url: location.href };
      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else {
          await navigator.clipboard.writeText(location.href);
          showToast('Book link copied!', 'success');
        }
      } catch {
        /* cancelled */
      }
    });
  }

  // Related Books
  const relatedEl = document.getElementById('related-shelf');
  if (relatedEl) {
    relatedEl.innerHTML = getRelatedBooks(b, 4).map(r => createBookCard(r)).join('');
    bindCardInteractions(relatedEl);
  }
}

