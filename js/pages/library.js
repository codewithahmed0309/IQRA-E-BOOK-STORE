/**
 * IQRA — Full Library Catalog Page Logic
 */
import { CATEGORIES, filterBooks, countByCategory } from '../data/catalog.js';
import { renderAppShell, createBookCard, bindCardInteractions, ICONS, escapeHtml } from '../utils/ui.js';

renderAppShell('library');

const params = new URLSearchParams(location.search);
let state = {
  query: params.get('q') || '',
  category: params.get('category') || 'all',
  sort: params.get('sort') || 'featured',
  layout: localStorage.getItem('iqra_lib_layout') || 'grid'
};

const searchInput = document.getElementById('lib-search');
const sortSelect = document.getElementById('lib-sort');
const chipRow = document.getElementById('lib-chips');
const gridEl = document.getElementById('lib-grid');
const infoEl = document.getElementById('lib-results-info');
const layoutBtn = document.getElementById('lib-layout-toggle');

if (searchInput) searchInput.value = state.query;
if (sortSelect) sortSelect.value = state.sort;
updateLayoutButton();
bindCardInteractions(gridEl);

function renderChips() {
  if (!chipRow) return;
  chipRow.innerHTML = CATEGORIES.map(cat => {
    const active = state.category === cat.id;
    return `
      <button type="button" class="chip" data-cat="${escapeHtml(cat.id)}" aria-pressed="${active}">
        ${escapeHtml(cat.label)} (${countByCategory(cat.id)})
      </button>
    `;
  }).join('');
}

function updateURL() {
  const next = new URLSearchParams();
  if (state.query) next.set('q', state.query);
  if (state.category !== 'all') next.set('category', state.category);
  if (state.sort !== 'featured') next.set('sort', state.sort);
  const qs = next.toString();
  history.replaceState(null, '', qs ? `library.html?${qs}` : 'library.html');
}

function updateLayoutButton() {
  if (!layoutBtn || !gridEl) return;
  gridEl.classList.toggle('book-grid--list', state.layout === 'list');
  layoutBtn.innerHTML = state.layout === 'list' ? ICONS.grid : ICONS.list;
  layoutBtn.setAttribute('aria-label', state.layout === 'list' ? 'Switch to grid view' : 'Switch to list view');
}

function renderBooks() {
  const books = filterBooks(state);
  if (infoEl) {
    const label = state.category === 'all' ? 'all categories' : state.category;
    infoEl.innerHTML = `<span>Showing <strong>${books.length}</strong> free ${books.length === 1 ? 'book' : 'books'} in ${escapeHtml(label)}</span>${(state.query || state.category !== 'all') ? `<button type="button" class="section-link" id="reset-filters">Clear filters</button>` : ''}`;
    document.getElementById('reset-filters')?.addEventListener('click', () => {
      state.query = '';
      state.category = 'all';
      if (searchInput) searchInput.value = '';
      renderChips();
      renderBooks();
      updateURL();
    });
  }

  if (!gridEl) return;
  if (!books.length) {
    gridEl.innerHTML = `
      <div class="empty-state" style="grid-column:1 / -1">
        <div class="empty-state__icon">${ICONS.search}</div>
        <h2 class="empty-state__title">No matching books found</h2>
        <p class="empty-state__text">Try searching by title, author, topic, or switch back to All Books.</p>
        <button type="button" class="btn btn--primary" id="empty-reset">Show All Books</button>
      </div>
    `;
    document.getElementById('empty-reset')?.addEventListener('click', () => {
      state.query = '';
      state.category = 'all';
      if (searchInput) searchInput.value = '';
      renderChips();
      renderBooks();
      updateURL();
    });
    return;
  }

  gridEl.innerHTML = books.map((b, i) => createBookCard(b, { eager: i < 4 })).join('');
}

let searchTimer;
searchInput?.addEventListener('input', (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.query = e.target.value;
    renderBooks();
    updateURL();
  }, 150);
});

sortSelect?.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderBooks();
  updateURL();
});

chipRow?.addEventListener('click', (e) => {
  const chip = e.target.closest('[data-cat]');
  if (!chip) return;
  state.category = chip.dataset.cat;
  renderChips();
  renderBooks();
  updateURL();
});

layoutBtn?.addEventListener('click', () => {
  state.layout = state.layout === 'list' ? 'grid' : 'list';
  localStorage.setItem('iqra_lib_layout', state.layout);
  updateLayoutButton();
});

renderChips();
renderBooks();
