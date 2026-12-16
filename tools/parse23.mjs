import fs from 'fs';

const html = fs.readFileSync(process.argv[2], 'utf8');
const dec = (s) => s
  .replace(/<[^>]+>/g, '')
  .replace(/&#x3C;/g, '<').replace(/&lt;/g, '<')
  .replace(/&#x3E;/g, '>').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'")
  .replace(/&#x26;apos;/g, "'").replace(/&amp;/g, '&');

const blocks = [];
const re = /<pre[^>]*class="[^"]*shiki[^"]*"[^>]*>([\s\S]*?)<\/pre>/g;
let m;
while ((m = re.exec(html))) {
  const body = m[1];
  const lines = [];
  const lre = /<span class="line">([\s\S]*?)<\/span>(?=<span class="line">|<\/code>|$)/g;
  let lm;
  while ((lm = lre.exec(body))) lines.push(dec(lm[1]));
  blocks.push(lines.join('\n'));
}
console.log('blocks:', blocks.length);
blocks.forEach((b, i) => {
  const lines = b.split('\n');
  console.log(`--- ${i} (${lines.length} lines) ---`);
  console.log(b.slice(0, 260));
});
