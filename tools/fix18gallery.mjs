import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const siteDir = path.join(root, 'UI component library/18');
const gf = path.join(siteDir, 'build/gallery.json');
const gal = JSON.parse(fs.readFileSync(gf, 'utf8'));
const alive = new Set(JSON.parse(fs.readFileSync(path.join(siteDir, 'build/alive.json'), 'utf8')));
gal.items = gal.items.filter((i) => alive.has(i.key));
const cats = new Set(gal.items.map((i) => i.cat));
gal.cats = gal.cats.filter((c) => cats.has(c.key));
fs.writeFileSync(gf, JSON.stringify(gal, null, 1), 'utf8');
console.log('kept', gal.items.length, 'of', alive.size, 'cats', gal.cats.length);

