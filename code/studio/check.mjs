// Checks the built site, and that nothing private is about to become public.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
const bad = [], pages = execSync("find _site -name '*.html'").toString().trim().split('\n');
for (const page of pages) {
  const html = readFileSync(page, 'utf8'), ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
  for (const [, u] of html.matchAll(/ (?:src|href)="([^"]*)"/g)) {
    if (u.startsWith('#')) { if (!ids.has(u.slice(1))) bad.push(`${page}: link to missing section ${u}`); }
    else if (!/^https:/.test(u)) { const f = '_site' + u.split(/[?#]/)[0]; if (!u.startsWith('/') || !existsSync(f.endsWith('/') ? f + 'index.html' : f)) bad.push(`${page}: missing "${u}"`); }
  }
  if (/\{\{|\{%/.test(html)) bad.push(`${page}: unprocessed template code`);
  if (/data-en=""/.test(html)) bad.push(`${page}: a sentence has no English translation`);
  if (/<(h1|h2|h3|p|li)[^>]*>\s*<\/\1>/.test(html)) bad.push(`${page}: an empty heading, paragraph or list item`);
}
for (const f of readdirSync('_site')) if (!['index.html', 'content', 'code', 'assets', 'coach', 'coaching', 'music', 'tongues', 'career', 'contact', 'write'].includes(f)) bad.push(`"${f}" should not be on the website`);
// GitHub adds assets/css/ from its default theme; nothing uses it
for (const [d, ok] of [['content', ['images']], ['code', ['fonts', 'style']], ['assets', ['css']]]) if (existsSync(`_site/${d}`)) for (const f of readdirSync(`_site/${d}`)) if (!ok.includes(f)) bad.push(`"${d}/${f}" should not be on the website`);
// Without an address the forms cannot send anything, so they must not be published
if (!/^form_url: "https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec"/m.test(readFileSync('content/words/site.yml', 'utf8'))) {
  const note = 'the forms are not connected yet: set form_url in content/words/site.yml (see code/studio/inbox.md)';
  if ((process.env.GITHUB_REF_NAME || execSync('git branch --show-current').toString().trim()) === 'main') bad.push(note); else console.log(`Do not publish: ${note}`);
}
// The repository is public: no email addresses or phone numbers in any text file
const files = execSync('git ls-files -co --exclude-standard -z').toString().split('\0').filter(f => f && existsSync(f) && !/\.(webp|jpg|png|woff2)$/.test(f));
for (const f of files) {
  const t = readFileSync(f, 'utf8');
  for (const [m] of t.matchAll(/[\w.+-]+@[\w-]+\.[a-z]{2,}|\+\d{1,3}(?:[ -]?\d{3}){3}\b/gi)) if (!/noreply@/.test(m) && f !== 'code/studio/paintings.html') bad.push(`${f}: looks like a private contact detail`);
}
if (bad.length) { console.error('Problems:\n- ' + bad.join('\n- ')); process.exit(1); }
console.log('Site is built and all checks pass.');
