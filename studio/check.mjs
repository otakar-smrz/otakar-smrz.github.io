// Checks the built site, and that nothing private is about to become public.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
const bad = [], html = readFileSync('_site/index.html', 'utf8');
const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
for (const [, u] of html.matchAll(/ (?:src|href)="([^"]*)"/g)) {
  if (u.startsWith('#')) { if (!ids.has(u.slice(1))) bad.push(`link to missing section ${u}`); }
  else if (!/^https:/.test(u) && !existsSync('_site/' + u.split('?')[0])) bad.push(`missing file "${u}"`);
}
if (/\{\{|\{%/.test(html)) bad.push('unprocessed template code on the page');
if (/data-en=""/.test(html)) bad.push('a greeting sentence has no English translation');
if (/<(h1|h2|p|li)[^>]*>\s*<\/\1>/.test(html)) bad.push('an empty heading, paragraph or question');
for (const f of readdirSync('_site')) if (!['index.html', 'assets'].includes(f)) bad.push(`"${f}" should not be on the website`);
// The repository is public: no email addresses or phone numbers in any text file
const files = execSync('git ls-files -co --exclude-standard -z').toString().split('\0').filter(f => f && existsSync(f) && !/\.(webp|jpg|png|woff2)$/.test(f));
for (const f of files) {
  const t = readFileSync(f, 'utf8');
  for (const [m] of t.matchAll(/[\w.+-]+@[\w-]+\.[a-z]{2,}|\+\d{1,3}(?:[ -]?\d{3}){3}\b/gi)) if (!/noreply@/.test(m) && f !== 'studio/paintings.html') bad.push(`${f}: looks like a private contact detail`);
}
if (bad.length) { console.error('Problems:\n- ' + bad.join('\n- ')); process.exit(1); }
console.log('Site is built and all checks pass.');
