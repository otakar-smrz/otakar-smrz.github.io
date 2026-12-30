// Renders the paintings: node code/studio/paint.cjs [name ...]   (no name: all of them)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const scenes = { forest: 'c', desert: 'ar', garden: 'fa', temple: 'ko', ruin: 'cz' }, want = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); let failed = false;
  p.on('pageerror', e => { failed = true; console.error(e.message); });
  await p.goto('file://' + path.join(__dirname, 'paintings.html'));
  if (!failed) for (const [name, id] of Object.entries(scenes)) if (!want.length || want.includes(name)) {
    const d = await p.evaluate(i => document.getElementById(i).toDataURL('image/webp', .8), id);
    fs.writeFileSync(path.join(__dirname, `../../content/images/paintings/${name}.webp`), Buffer.from(d.split(',')[1], 'base64')); console.log(name);
  }
  await b.close(); if (failed) process.exit(1);
})();
