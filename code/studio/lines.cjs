// Draws the five lines in their light and dark versions: node code/studio/lines.cjs [name ...]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), want = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), out = path.join(__dirname, '../../content/images/lines');
  fs.mkdirSync(out, { recursive: true });
  await p.goto('file://' + path.join(__dirname, 'lines.html'));
  for (const n of await p.evaluate(() => names)) if (!want.length || want.includes(n)) for (const dark of [false, true]) {
    const d = await p.evaluate(([n, k]) => paint(n, k), [n, dark]);
    fs.writeFileSync(['sign', 'logo'].includes(n) ? `${out}/../${n}${dark ? '-dark' : ''}.png` : `${out}/${n}${dark ? '-dark' : ''}.webp`, Buffer.from(d.split(',')[1], 'base64'));
  }
  await b.close();
})();
