// Fills in the forms of the built page and passes them to inbox.gs, with stand-ins for the Google services: node code/studio/forms.cjs
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const root = path.join(__dirname, '../../_site'), to = 'https://script.google.com/macros/s/test/exec', site = 'https://site.test';
const google = (inSheet = true) => {
  let made = 0; const rows = [], mails = [], cache = {}, props = {};
  const range = { setValues: v => (rows.push(...v), range), setFontWeight: () => range, setBackground: () => range, setDataValidation: () => range, getValues: () => [rows[0]] };
  const tab = { getRange: () => range, setFrozenRows() {}, getMaxRows: () => 1000, getLastColumn: () => rows[0].length, appendRow: r => rows.push(r) };
  const book = { getId: () => 'id', getUrl: () => 'url', getSheetByName: () => rows.length ? tab : null, insertSheet: () => tab }, rule = { requireValueInList: () => rule, build() {} };
  const box = vm.createContext({ console: { log() {}, error: console.error },
    SpreadsheetApp: { getActiveSpreadsheet: () => inSheet ? book : null, create: () => { made++; return book; }, openById: id => (assert.equal(id, 'id'), book), newDataValidation: () => rule, flush() {} },
    PropertiesService: { getScriptProperties: () => ({ setProperty: (k, v) => { props[k] = v; }, getProperty: k => props[k] }) },
    CacheService: { getScriptCache: () => ({ get: k => cache[k] ?? null, put: (k, v) => { cache[k] = v; } }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    ContentService: { MimeType: { JSON: 1 }, createTextOutput: t => ({ setMimeType: () => t }) },
    Session: { getEffectiveUser: () => ({ getEmail: () => 'owner' }) }, MailApp: { sendEmail: m => mails.push(m) } });
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'inbox.gs'), 'utf8'), box);
  box.setup(); box.setup(); assert.equal(made, inSheet ? 0 : 1); assert.equal(rows.length, 1);
  return { rows, mails, post: parameter => JSON.parse(box.doPost({ parameter })).ok, last: () => Object.fromEntries(rows[0].map((h, i) => [h, rows.at(-1)[i]])) };
};
const at = '@', visitor = 'visitor' + at + 'example.org';

// The script alone, outside a Sheet
{
  const g = google(false), good = { form: 'write', name: 'A', email: visitor, interest: 'Music', message: '=1+1', seconds: '20' };
  assert(g.post(good)); assert.equal(g.last().Message, "'=1+1"); assert.equal(g.last().Stage, 'New'); assert.equal(g.mails[0].replyTo, visitor); assert(/not verified/.test(g.mails[0].body)); assert(!g.mails[0].htmlBody);
  for (const bad of [{ name: '' }, { email: 'no' }, { email: visitor + ',' + visitor }, { message: ' ' }]) assert(!g.post({ ...good, ...bad }), JSON.stringify(bad));
  for (const run of ['=IMPORTXML(A1)', '+1', '-1', '@a', "'=1"]) { assert(g.post({ ...good, name: run, interest: run })); assert.equal(g.last().Interest, "'" + run); assert(g.last().Name.startsWith("'")); }
  assert(g.post({ ...good, name: 'A\r\nBcc: x' })); assert(!/[\r\n]/.test(g.mails.at(-1).subject)); g.mails.length = 1;
  for (const odd of [{ fax: '1' }, { seconds: '1' }, { seconds: '' }, { message: 'http://a http://b http://c' }, { name: 'www.a' }]) { assert(g.post({ ...good, ...odd })); assert.equal(g.last().Stage, 'Spam?', JSON.stringify(odd)); }
  assert.equal(g.mails.length, 1);
  for (let i = 0; i < 25; i++) assert(g.post({ ...good, fax: '1' }));
  assert(!g.post({ ...good, fax: '1' })); assert(g.post(good), 'a flood of spam shuts out real people');
}

// The pages with the script
(async () => {
  const b = await chromium.launch(), g = google(); let down = false;
  const open = async url => {
    const p = await b.newPage(); p.setDefaultTimeout(8000);
    await p.clock.install();
    await p.route('**/*', r => {
      const u = new URL(r.request().url());
      if (u.href === to) return down ? r.abort() : r.fulfill({ headers: { 'access-control-allow-origin': '*' }, json: { ok: g.post(Object.fromEntries(new URLSearchParams(r.request().postData()))) } });
      const f = path.join(root, u.pathname.endsWith('/') ? u.pathname + 'index.html' : u.pathname);
      return u.origin === site && fs.existsSync(f) ? r.fulfill({ path: f }) : r.abort();
    });
    await p.goto(site + url); await p.evaluate(t => { const f = document.querySelector('.form'); if (f) f.dataset.to = t; }, to); await p.clock.runFor(10000);
    return p;
  };
  const on = p => p.evaluate(() => [...document.querySelectorAll('[name=why]:checked')].map(x => x.value).join());
  const seen = (p, t) => p.getByText(t, { exact: true }).first().isVisible();
  const c = await open('/contact/?why=Music&why=Coaching#en');
  assert.equal(await on(c), 'Coaching,Music'); assert(await seen(c, 'What change do you seek?')); assert(!await seen(c, 'What is on your mind?'));
  await c.click('.form button'); assert.equal(g.rows.length, 1, 'an empty form was sent');
  await c.fill('[name=name]', 'Jana'); await c.fill('[name=email]', visitor);
  await c.click('.form button'); assert.equal(g.rows.length, 1, 'a message without words was sent'); await c.fill('[name=message]', 'Hello\nthere');
  down = true; await c.click('.form button'); await c.waitForSelector('.failed'); assert.equal(await c.inputValue('[name=name]'), 'Jana');
  down = false; await c.click('.form button'); await c.waitForSelector('.done');
  let r = g.last(); assert.deepEqual([r.Name, r.Language, r.Interest, r.Message, r.Stage], ["'Jana", "'English", "'Coaching, Music", "'Hello\nthere", 'New']);
  // Topics can be switched off and on by hand, and unknown ones are ignored
  const w = await open('/contact/?why=Nonsense&why=music#cs'); assert.equal(await on(w), 'Music'); assert(await seen(w, 'O čem přemýšlíte?'));
  await w.click('[value=Music]'); await w.click('[value=Coaching]'); assert.equal(await on(w), 'Coaching'); assert(await seen(w, 'Jakou změnu hledáte?'));
  await w.click('[value=Coaching]'); await w.fill('[name=name]', 'Sam'); await w.fill('[name=email]', visitor); await w.fill('[name=message]', 'Ahoj'); await w.click('.form button'); await w.waitForSelector('.done');
  r = g.last(); assert.deepEqual([r.Interest, r.Language, r.Stage], ['', "'Czech", 'New']); assert.equal(g.mails.length, 2);
  // One language at a time, the switch between them, and the way from coaching to the form in the same language
  const l = await open('/coaching/#cs');
  const title = async () => (await l.locator('.pill:visible').innerText()).trim().replace(/\s+/g, ' ');
  assert.equal(await title(), 'Koučování or coaching?'); await l.click('.pill a:visible');
  assert.equal(await title(), 'Coaching nebo koučování?'); assert.equal(await l.locator('h1:visible').count(), 1);
  await l.keyboard.press('Enter'); assert.equal(await title(), 'Koučování or coaching?');
  assert.equal(await l.locator('a[href^="/contact/?why="]:visible').count(), 2);
  await l.click('.last .button:visible'); await l.waitForURL('**/contact/?why=Coaching#cs'); assert.equal(await title(), 'Kontakt or contact?'); assert.equal(await on(l), 'Coaching'); assert.equal(await l.inputValue('[name=language]'), 'Czech');
  // The address before 2027-01-01
  await l.goto(site + '/write/?about=music'); await l.waitForURL('**/contact/?why=music'); assert.equal(await on(l), 'Music');
  // The chosen language holds across the pages, and when going back
  await l.goto(site + '/contact/'); assert.equal(await title(), 'Kontakt or contact?'); await l.click('.pill a:visible');
  await l.click('.menu a[href="/music/"]'); await l.click('.menu a[href="/coaching/"]'); assert.equal(await title(), 'Coaching nebo koučování?');
  await l.click('.pill a:visible'); await l.click('.menu a[href="/contact/"]'); assert.equal(await title(), 'Kontakt or contact?'); await l.click('.pill a:visible');
  await l.goBack(); assert.equal(await title(), 'Coaching nebo koučování?');
  // The topics stay in one row, without making the page wider
  await l.goto(site + '/contact/');
  for (const width of [320, 360, 390, 430, 600, 768, 820, 1280]) for (const lang of ['en', 'cs']) {
    await l.setViewportSize({ width, height: 800 });
    assert.deepEqual(await l.evaluate(x => { document.documentElement.dataset.lang = x; return [new Set([...document.querySelectorAll('.pick')].map(p => p.offsetTop)).size, document.documentElement.scrollWidth]; }, lang), [1, width]);
  }
  // The golden dot opens into the degree and closes again
  await l.goto(site + '/'); const name = async () => (await l.locator('h1').innerText()).replace(/\s+/g, ' ');
  assert.equal(await name(), "Hello, I'm Otakar Smrž."); await l.click('.dot'); assert.equal(await name(), "Hello, I'm Otakar Smrž, Ph.D."); await l.click('.dot'); assert.equal(await name(), "Hello, I'm Otakar Smrž.");
  await b.close(); console.log('The contact form works.');
})().catch(e => { console.error(e); process.exit(1); });
