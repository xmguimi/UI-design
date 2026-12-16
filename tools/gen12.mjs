import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const site = path.join(root, 'UI component library/12');
const compDir = path.join(site, 'components');
const descs = JSON.parse(fs.readFileSync(path.join(root, 'tools/desc-12.json'), 'utf8'));

const dirs = fs.readdirSync(compDir).filter((d) => fs.statSync(path.join(compDir, d)).isDirectory());

const cats = [];
const items = [];
for (const name of dirs.sort()) {
  const d = descs[name] || {};
  const catCn = d.cat || '其他';
  if (!cats.find((c) => c.key === catCn)) cats.push({ key: catCn, cn: catCn });

  const idxPath = path.join(compDir, name, 'index.html');
  const html = fs.readFileSync(idxPath, 'utf8');
  const links = [...html.matchAll(/<link[^>]+href="([^"]+\.css)"/g)].map((m) => m[1]).filter((u) => !/^https?:/.test(u));
  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+\.js)"/g)].map((m) => m[1]).filter((u) => !/^https?:/.test(u));

  let src = `<!-- Codrops · ${name} -->\n<!-- 本地路径：12/components/${name}/index.html（整页可跑，含图片与字体资源） -->\n<!-- 原仓库：https://github.com/codrops/${name} -->\n\n`;
  for (const f of links.slice(0, 3)) {
    const p = path.join(compDir, name, f);
    if (!fs.existsSync(p)) continue;
    const t = fs.readFileSync(p, 'utf8');
    src += `/* ---------- ${f} ---------- */\n` + t.slice(0, 9000) + (t.length > 9000 ? '\n/* …（截断，完整文件见本地 components/' + name + '/' + f + '） */' : '') + '\n\n';
  }
  for (const f of scripts.slice(0, 2)) {
    const p = path.join(compDir, name, f);
    if (!fs.existsSync(p)) continue;
    const t = fs.readFileSync(p, 'utf8');
    src += `// ---------- ${f} ----------\n` + t.slice(0, 9000) + (t.length > 9000 ? '\n// …（截断，完整文件见本地 components/' + name + '/' + f + '）' : '') + '\n\n';
  }
  if (links.length === 0 && scripts.length === 0) {
    src += '<!-- 纯 HTML + 内联样式实现，直接看 components/' + name + '/index.html -->\n';
  }

  items.push({
    key: name,
    name,
    compCn: d.cn || name,
    descCn: d.desc || '',
    cat: catCn,
    catCn,
    comp: 'codrops',
    file: 'components/' + name + '/index.html',
    url: 'components/' + name + '/index.html',
    src,
  });
}

fs.mkdirSync(path.join(site, 'build'), { recursive: true });
fs.writeFileSync(path.join(site, 'build/gallery.json'), JSON.stringify({ cats, items }, null, 1), 'utf8');
console.log('12 gallery:', items.length, 'demos,', cats.length, 'cats');
