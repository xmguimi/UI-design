import fs from 'fs';
const meta = JSON.parse(fs.readFileSync('src19/meta.json', 'utf8'));
const chunk = Number(process.argv[2] || 0);
const per = 24;
const slice = meta.slice(chunk * per, chunk * per + per);
const cells = slice.map((m) => `<figure><img src="file:///C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI%20component%20library/19/media/${m.slug}.jpg"><figcaption>${m.slug}</figcaption></figure>`).join('');
const html = `<html><body style="margin:0;background:#111;color:#fff;font:13px/1.3 system-ui;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px">${cells}
<style>figure{margin:0}img{width:100%;height:150px;object-fit:cover;display:block;background:#222}figcaption{padding:3px 2px;font-size:12px;color:#9cf}</style></body></html>`;
fs.mkdirSync('build19', { recursive: true });
fs.writeFileSync(`build19/sheet${chunk}.html`, html);
console.log('sheet', chunk, slice.length);
