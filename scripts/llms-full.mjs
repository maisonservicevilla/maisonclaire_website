// Post-build: writes out/llms-full.txt, the main text of every content page in
// plain Markdown, taken from the built HTML so it always matches the website.
import fs from 'node:fs/promises';
const SITE = 'https://maisonclaire.in';
const skip = new Set(['/sitemap/', '/gallery/']);
const ent = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const dec = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, n) => ent[n]);
const flat = (s) => dec(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').replace(/ ([.,;:!?])/g, '$1').trim();

const list = [...(await fs.readFile('out/sitemap.xml', 'utf8')).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ''));
const parts = [`# Maison Claire Service Villa: full website text\n\nShort version: ${SITE}/llms.txt`];
for (const p of list) {
  if (skip.has(p)) continue;
  const html = await fs.readFile(`out${p}index.html`, 'utf8');
  const title = dec(html.match(/<title>([^<]*)/)[1]);
  let m = html.slice(html.indexOf('<main'), html.lastIndexOf('</main>'));
  m = m.replace(/<(script|style|svg|nav|form|iframe|dialog|noscript|button)\b[\s\S]*?<\/\1>/g, ' ');
  const out = [];
  for (const [, tag, body] of m.matchAll(/<(h1|h2|h3|h4|p|li|tr|summary|dt|dd|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
    const t = tag === 'tr' ? [...body.matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => flat(c[1])).join(' | ') : flat(body);
    if (!t) continue;
    const line = tag === 'h1' ? `Heading: ${t}` : tag === 'h2' || tag === 'summary' ? `### ${t}` : /^h/.test(tag) ? `#### ${t}` : /li|tr|dd/.test(tag) ? `- ${t}` : t;
    if (!out.includes(line)) out.push(line);
  }
  parts.push(`## ${title}\nURL: ${SITE}${p}\n\n${out.join('\n')}`);
}
await fs.writeFile('out/llms-full.txt', parts.join('\n\n') + '\n');
console.log(`llms-full: ${parts.length - 1} pages`);
