/**
 * IQRA — Lightweight LocalStorage Persistence (Zero tracking, zero payment data)
 */
const KEYS = {
  theme: 'iqra_theme',
  saved: 'iqra_saved_books',
  progress: 'iqra_reading_progress',
  notes: 'iqra_notes',
  recent: 'iqra_recent_books',
  downloads: 'iqra_download_history',
  readerPrefs: 'iqra_reader_prefs',
  identity: 'iqra_reader_identity'
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* quota or private mode */
  }
}

/* Theme (App UI) */
export function getTheme() {
  return localStorage.getItem(KEYS.theme) || 'dark';
}

export function setTheme(theme) {
  localStorage.setItem(KEYS.theme, theme);
  document.documentElement.setAttribute('data-theme', theme);
}

/* Saved / Bookmarked Books */
export function getSavedBooks() {
  return readJSON(KEYS.saved, []);
}

export function isBookSaved(bookId) {
  return getSavedBooks().includes(bookId);
}

export function toggleSavedBook(bookId) {
  const list = getSavedBooks();
  const exists = list.includes(bookId);
  const next = exists ? list.filter(id => id !== bookId) : [bookId, ...list];
  writeJSON(KEYS.saved, next);
  window.dispatchEvent(new CustomEvent('iqra:saved-change', { detail: { count: next.length } }));
  return !exists;
}

/* Reading Progress */
export function getAllProgress() {
  return readJSON(KEYS.progress, {});
}

export function getBookProgress(bookId) {
  const all = getAllProgress();
  return all[bookId] || null;
}

export function saveBookProgress(bookId, { chapterIndex, totalChapters, percent }) {
  const all = getAllProgress();
  all[bookId] = {
    chapterIndex,
    totalChapters,
    percent: Math.max(0, Math.min(100, Math.round(percent))),
    updatedAt: Date.now()
  };
  writeJSON(KEYS.progress, all);
}

export function getMostRecentProgress() {
  const all = getAllProgress();
  const entries = Object.entries(all);
  if (!entries.length) return null;
  entries.sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));
  return { bookId: entries[0][0], ...entries[0][1] };
}

/* Recently Viewed */
export function getRecentBooks() {
  return readJSON(KEYS.recent, []);
}

export function recordRecentBook(bookId) {
  const list = getRecentBooks().filter(id => id !== bookId);
  list.unshift(bookId);
  writeJSON(KEYS.recent, list.slice(0, 8));
}

/* Personal Notes & Highlights */
export function getAllNotes() {
  return readJSON(KEYS.notes, []);
}

export function getNotesForBook(bookId) {
  return getAllNotes().filter(n => n.bookId === bookId);
}

export function addNote({ bookId, bookTitle, chapterTitle = '', chapterIndex = 0, text }) {
  const clean = text.trim();
  if (!clean) return null;
  const note = {
    id: 'n_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
    bookId,
    bookTitle,
    chapterTitle,
    chapterIndex,
    text: clean,
    createdAt: Date.now()
  };
  const notes = getAllNotes();
  notes.unshift(note);
  writeJSON(KEYS.notes, notes);
  return note;
}

export function deleteNote(noteId) {
  const notes = getAllNotes().filter(n => n.id !== noteId);
  writeJSON(KEYS.notes, notes);
}

/* Download History */
export function getDownloadHistory() {
  return readJSON(KEYS.downloads, []);
}

export function recordDownload(bookId, title) {
  const list = getDownloadHistory().filter(item => item.bookId !== bookId);
  list.unshift({ bookId, title, downloadedAt: Date.now() });
  writeJSON(KEYS.downloads, list.slice(0, 20));
}

/* Reader Preferences */
const DEFAULT_READER_PREFS = {
  theme: 'obsidian',
  fontSize: 18,
  fontFamily: 'serif',
  leading: 1.85,
  width: 700
};

export function getReaderPrefs() {
  return { ...DEFAULT_READER_PREFS, ...readJSON(KEYS.readerPrefs, {}) };
}

export function saveReaderPrefs(updates) {
  const next = { ...getReaderPrefs(), ...updates };
  writeJSON(KEYS.readerPrefs, next);
  return next;
}

export function clearAllUserData() {
  Object.values(KEYS).forEach(k => {
    if (k !== KEYS.theme) localStorage.removeItem(k);
  });
  window.dispatchEvent(new CustomEvent('iqra:saved-change', { detail: { count: 0 } }));
}
