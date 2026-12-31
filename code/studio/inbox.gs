// Receives the website's forms and adds each message to a private Google Sheet.
// It lives at script.google.com, or in the Sheet itself (Extensions > Apps Script). How to set it up: code/studio/inbox.md
// The email comes from Otakar's own address, so it has to say that a stranger wrote it
const WARNING = 'Someone wrote this in a form on your website. The name and the address are not verified: be careful with links, attachments, and requests for money or passwords.\n\n';
const TAB = 'Inbox', PER_HOUR = 30;
const COLUMNS = ['Received', 'Source', 'Name', 'Email', 'Interest', 'Language', 'Message', 'Stage', 'Last contact', 'Next step', 'Next date', 'Notes'];
const STAGES = ['New', 'In touch', 'Agreed', 'Closed', 'Spam?'];

// Run this once by hand. It creates the Sheet, unless the script is already in one, and asks for the permissions.
function setup() {
  const store = PropertiesService.getScriptProperties(), known = store.getProperty('book');
  const book = known ? SpreadsheetApp.openById(known) : SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.create('Website inbox');
  store.setProperty('book', book.getId());
  console.log(book.getUrl());
  if (book.getSheetByName(TAB)) return;
  const tab = book.insertSheet(TAB, 0);
  tab.getRange(1, 1, 1, COLUMNS.length).setValues([COLUMNS]).setFontWeight('bold').setBackground('#eadff3');
  tab.setFrozenRows(1);
  tab.getRange(2, COLUMNS.indexOf('Stage') + 1, tab.getMaxRows() - 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STAGES).build());
}

function doPost(e) {
  const answer = ok => ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
  const p = (e && e.parameter) || {}, get = (k, max) => String(p[k] || '').trim().slice(0, max);
  const line = (k, max) => get(k, max).replace(/\s+/g, ' ');
  const coaching = p.form === 'coaching', name = line('name', 100), email = line('email', 200), message = get('message', 4000);
  if (!coaching && p.form !== 'write' || !name) return answer(false);
  if (email ? !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) : coaching) return answer(false);
  if (!message) return answer(false);

  const links = s => (s.match(/https?:|www\./gi) || []).length;
  const doubtful = !!p.fax || !(Number(p.seconds) >= 3) || links(message) > 2 || links(name) > 0;
  const record = {
    Received: new Date(), Source: coaching ? 'Coaching form' : 'Write to me form', Name: name, Email: email,
    Interest: coaching ? 'Coaching' : line('interest', 40), Language: line('language', 40),
    Message: message, Stage: doubtful ? 'Spam?' : 'New',
  };

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    // Doubtful messages are counted apart, so that a flood of them does not shut out real people
    const cache = CacheService.getScriptCache(), key = `${Math.floor(Date.now() / 36e5)} ${doubtful}`, count = Number(cache.get(key) || 0);
    if (count >= PER_HOUR) return answer(false);
    cache.put(key, String(count + 1), 3600);
    const tab = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('book')).getSheetByName(TAB);
    const heads = tab.getRange(1, 1, 1, tab.getLastColumn()).getValues()[0];
    // The apostrophe makes Google Sheets keep a visitor's text as text, and never run it as a formula
    tab.appendRow(heads.map(h => typeof record[h] === 'string' && record[h] && h !== 'Stage' ? "'" + record[h] : record[h] || ''));
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }

  if (!doubtful) try {
    const mail = { to: Session.getEffectiveUser().getEmail(), subject: `Website: ${record.Interest || 'Message'} from ${name}`, body: WARNING + ['Name', 'Email', 'Interest', 'Language', 'Message'].filter(k => record[k]).map(k => `${k}: ${record[k]}`).join('\n') };
    if (email) mail.replyTo = email;
    MailApp.sendEmail(mail);
  } catch (error) { console.error(error); } // the message is already in the sheet
  return answer(true);
}
