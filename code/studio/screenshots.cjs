// Pictures of the built page: node code/studio/screenshots.cjs <output folder>
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../../_site'), out = process.argv[2] || 'screenshots';
const type = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const server = http.createServer((q, s) => {
  let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith(path.sep)) f += 'index.html';
  if (!f.startsWith(root) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'content-type': type[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s);
});
(async () => {
  fs.mkdirSync(out, { recursive: true }); await new Promise(r => server.listen(0, r));
  const b = await chromium.launch(); let failed = false;
  for (const [page, url] of [['home', '/'], ['coaching', '/coaching/'], ['music', '/music/'], ['tongues', '/tongues/'], ['career', '/career/'], ['contact', '/contact/?why=Coaching']]) for (const [size, width, colorScheme] of [['desktop', 1280, 'light'], ['phone', 390, 'light'], ['phone-dark', 390, 'dark']]) {
    const name = `${page}-${size}`, p = await b.newPage({ viewport: { width, height: 844 }, colorScheme, deviceScaleFactor: 1 });
    p.on('pageerror', e => { failed = true; console.error(e.message); });
    await p.goto(`http://localhost:${server.address().port}${url}`);
    await p.evaluate(async () => { const i = [...document.images]; i.forEach(x => x.loading = 'eager'); await Promise.all(i.map(x => x.decode())); await document.fonts.ready; });
    if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) { failed = true; console.error(`${name}: the page scrolls sideways`); }
    if (page === 'tongues') await p.locator('.t').last().click();
    if (page === 'tongues' && !await p.locator('#tip').isVisible()) { failed = true; console.error(`${name}: tapping a sentence shows no translation`); }
    await p.keyboard.press('Escape'); await p.mouse.move(0, 0); await p.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0); });
    await p.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  }
  const old = await b.newPage(); await old.goto(`http://localhost:${server.address().port}/coach/#talk`); await old.waitForURL('**/coaching/#talk', { timeout: 5000 }).catch(() => { failed = true; console.error('/coach/ does not forward to /coaching/'); });
  await b.close(); server.close(); if (failed) process.exit(1); console.log(`Screenshots are in ${out}`);
})();
