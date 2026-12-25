/**
 * IQRA — My Shelf (Bookmarks, Progress, Highlights & Downloads)
 */
import { getBookById } from '../data/catalog.js';
import {
  getSavedBooks,
  getRecentBooks,
  getDownloadHistory,
  clearAllUserData
} from '../utils/storage.js';
import {
  renderAppShell,
  createBookCard,
  bindCardInteractions,
  formatRelativeDate,
  showToast,
  ICONS,
  escapeHtml
} from '../utils/ui.js';

renderAppShell('saved');

let activeTab = 'saved';
const panel = document.getElementById('shelf-panel');
const tabBar = document.getElementById('shelf-tabs');

tabBar?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-tab]');
  if (!btn) return;
  activeTab = btn.dataset.tab;
  tabBar.querySelectorAll('[data-tab]').forEach(t => t.setAttribute('aria-selected', String(t === btn)));
  renderTab();
});

window.addEventListener('iqra:saved-change', () => {
  if (activeTab === 'saved') renderTab();
});

document.getElementById('clear-shelf-btn')?.addEventListener('click', () => {
  if (!confirm('Clear your saved shelf, downloads and history on this device?')) return;
  clearAllUserData();
  renderTab();
  showToast('Local shelf data cleared');
});

function renderTab() {
  if (!panel) return;

  if (activeTab === 'saved') {
    const ids = getSavedBooks();
    const books = ids.map(getBookById).filter(Boolean);
    if (!books.length) {
      panel.innerHTML = emptyState('No saved books yet', 'Tap the bookmark icon on any free book to build your personal reading list.');
      return;
    }
    panel.innerHTML = `<div class="book-grid" id="shelf-grid">${books.map(b => createBookCard(b)).join('')}</div>`;
    bindCardInteractions(document.getElementById('shelf-grid'));
    return;
  }

  if (activeTab === 'downloads') {
    const list = getDownloadHistory();
    if (!list.length) {
      const recents = getRecentBooks().map(getBookById).filter(Boolean);
      panel.innerHTML = recents.length
        ? `<p style="color:var(--text-muted);font-size:0.86rem;margin-bottom:1rem">Recently viewed books:</p><div class="book-grid" id="recent-grid">${recents.map(b => createBookCard(b)).join('')}</div>`
        : emptyState('No downloads yet', 'Download any book for free from the Library or Book Details page to see your history here.');
      bindCardInteractions(document.getElementById('recent-grid'));
      return;
    }
    panel.innerHTML = `<div class="chapter-list">${list.map(item => `
      <a href="book.html?id=${encodeURIComponent(item.bookId)}" class="chapter-item">
        <div class="chapter-item__left">
          <span style="color:var(--accent-emerald)">${ICONS.download}</span>
          <div>
            <div class="chapter-item__title">${escapeHtml(item.title)}</div>
            <div class="chapter-item__meta">Saved ${formatRelativeDate(item.downloadedAt)} · Free</div>
          </div>
        </div>
        <span style="color:var(--accent-gold)">${ICONS.arrowRight}</span>
      </a>
    `).join('')}</div>`;
  }
}

function emptyState(title, text) {
  return `
    <div class="empty-state">
      <div class="empty-state__icon">${ICONS.saved}</div>
      <h2 class="empty-state__title">${escapeHtml(title)}</h2>
      <p class="empty-state__text">${escapeHtml(text)}</p>
      <a href="library.html" class="btn btn--primary">Explore Free Library</a>
    </div>
  `;
}

renderTab();
