/**
 * Asks for name + email before a download, then records it in Google Sheets.
 */
import { sendDownloadToSheet } from './sheets.js';

const KEY = 'iqra_reader_identity';

function remembered() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}

export function askBeforeDownload(book, onConfirm) {
  if (document.querySelector('.download-gate')) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'download-gate';
  dialog.setAttribute('aria-labelledby', 'gate-title');
  dialog.innerHTML = `
    <form>
      <h2 id="gate-title">Download this book</h2>
      <p class="download-gate__book"></p>
      <label>Name
        <input name="name" type="text" autocomplete="name" required minlength="2" maxlength="80" pattern=".*\\S.*\\S.*">
      </label>
      <label>Email
        <input name="email" type="email" autocomplete="email" required maxlength="120">
      </label>
      <p class="download-gate__note">Your name, email, the book title and the download time are saved by IQRA.</p>
      <div class="download-gate__actions">
        <button type="button" class="btn btn--secondary" data-cancel>Cancel</button>
        <button type="submit" class="btn btn--primary">Download</button>
      </div>
    </form>`;

  dialog.querySelector('.download-gate__book').textContent = book.title;
  const form = dialog.querySelector('form');
  const saved = remembered();
  form.elements.name.value = saved.name || '';
  form.elements.email.value = saved.email || '';

  dialog.querySelector('[data-cancel]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => dialog.remove());

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    try { localStorage.setItem(KEY, JSON.stringify({ name, email })); } catch { /* private mode */ }

    // Not awaited: the download must start within this click or the browser may block it
    sendDownloadToSheet({ name, email, bookTitle: book.title, bookId: book.id });
    dialog.close();
    onConfirm();
  });

  document.body.appendChild(dialog);
  dialog.showModal();
}
