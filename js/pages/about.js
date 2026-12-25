/**
 * IQRA — About & Contact Page Logic
 */
import { BOOKS } from '../data/catalog.js';
import { renderAppShell } from '../utils/ui.js';

renderAppShell('about');

const totalEl = document.getElementById('about-book-count');
if (totalEl) totalEl.textContent = String(BOOKS.length);
