// Paste into Google Apps Script, then deploy as a Web app (Execute as: Me, Access: Anyone)
const SHEET_ID = '1xbfrrooohHwOAH8fBX7awQV0dgP7FyZeQ545TlYPVAY';
const TAB = 'Downloads';

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const name = clean(data.name);
  const email = clean(data.email);
  const book = clean(data.bookTitle);
  if (!name || !email || !book) return ContentService.createTextOutput('missing fields');

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const file = SpreadsheetApp.openById(SHEET_ID);
    let sheet = file.getSheetByName(TAB);
    if (!sheet) {
      sheet = file.insertSheet(TAB);
      sheet.appendRow(['Timestamp', 'Name', 'Email', 'Book']);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date(), name, email, book]);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}

// Trim, limit length, and stop text from being run as a spreadsheet formula
function clean(value) {
  const text = String(value || '').trim().slice(0, 150);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}
