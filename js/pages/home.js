/**
 * IQRA — Home Page Logic
 */
import { BOOKS, CATEGORIES, getFeaturedBooks, countByCategory } from '../data/catalog.js';
import { renderAppShell, createBookCard, bindCardInteractions, ICONS, escapeHtml } from '../utils/ui.js';

renderAppShell('home');

// Hero Search → redirects directly to library.html?q=...
const heroForm = document.getElementById('hero-search-form');
heroForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = document.getElementById('hero-search-input')?.value.trim() || '';
  location.href = q ? `library.html?q=${encodeURIComponent(q)}` : 'library.html';
});

// Spotlight Covers in Hero (Desktop)
const spotlightEl = document.getElementById('hero-spotlight');
if (spotlightEl) {
  const featured = getFeaturedBooks().slice(0, 3);
  spotlightEl.innerHTML = featured
    .map((b, i) => `
      <a href="book.html?id=${encodeURIComponent(b.id)}" class="spotlight-card ${i === 1 ? 'spotlight-card--main' : ''}" aria-label="${escapeHtml(b.title)}">
        <img src="${escapeHtml(b.cover)}" alt="${escapeHtml(b.title)} cover" width="560" height="840" loading="eager">
      </a>
    `)
    .join('');
}

// Featured Shelf
const featuredEl = document.getElementById('featured-shelf');
if (featuredEl) {
  featuredEl.innerHTML = getFeaturedBooks().map((b, i) => createBookCard(b, { eager: i < 2 })).join('');
  bindCardInteractions(featuredEl);
}

// Categories Grid
const catEl = document.getElementById('category-grid');
if (catEl) {
  catEl.innerHTML = CATEGORIES.filter(c => c.id !== 'all')
    .map(c => {
      const count = countByCategory(c.id);
      return `
        <a class="cat-tile" href="library.html?category=${encodeURIComponent(c.id)}">
          <span class="cat-tile__icon" aria-hidden="true">${ICONS[c.icon] || ICONS.book}</span>
          <div>
            <div class="cat-tile__name">${escapeHtml(c.label)}</div>
            <div class="cat-tile__count">${count} free ${count === 1 ? 'book' : 'books'}</div>
          </div>
        </a>
      `;
    })
    .join('');
}

// All Books Grid
const allEl = document.getElementById('home-all-books');
if (allEl) {
  allEl.innerHTML = BOOKS.slice(0, 4).map(b => createBookCard(b)).join('');
  bindCardInteractions(allEl);
}

// Hero total count
const countEl = document.getElementById('stat-books');
if (countEl) countEl.textContent = `${BOOKS.length}`;
