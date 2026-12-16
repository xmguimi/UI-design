// 给 05 / 07 这类「组件名 + 示例名」的站点补中文简介与中文组件名
// 用法: node tools/apply-desc.mjs 05 07
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const LIB = path.join(ROOT, 'UI component library');
const MAP = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'desc-05-07.json'), 'utf8'));

for (const id of process.argv.slice(2)) {
  const siteDir = path.join(LIB, id, 'site');
  const src = JSON.parse(
    fs.readFileSync(path.join(siteDir, 'data.js'), 'utf8').replace(/^window\.GALLERY=/, '').replace(/;\s*$/, '')
  );
  const m = MAP[id] || {};
  const missing = [];
  const items = src.items.map((it) => {
    const out = { ...it };
    const [fam, ...rest] = String(it.key).split('/');
    let variant = rest.join('/') || it.name;
    if (variant.startsWith(fam + '-')) variant = variant.slice(fam.length + 1);
    if (m.family) {
      // 07 型：组件族 + 示例变体
      const cnFam = m.family[fam];
      const cnVar = m.variant[variant] || m.variant[it.name] || '';
      if (cnFam) out.compCn = cnFam;
      if (cnFam && cnVar) out.descCn = cnFam + ' · ' + cnVar;
      else if (!cnFam) missing.push(fam);
      else if (!cnVar) missing.push(fam + '/' + variant);
    } else {
      // 05 型：一个键一个组件
      const e = m[variant] || m[it.key];
      if (e) {
        out.compCn = e.cn;
        out.descCn = e.d;
      } else missing.push(it.key);
    }
    return out;
  });
  fs.mkdirSync(path.join(LIB, id, 'build'), { recursive: true });
  const note = id === '05'
    ? '共 50 个 Animate UI 组件与动效示例，源码为完整 React 组件，可直接复制使用。'
    : '共 94 个 Motion Primitives 示例，按布局、文字、交互三组整理，源码为完整 React 组件。';
  fs.writeFileSync(
    path.join(LIB, id, 'build', 'gallery.json'),
    JSON.stringify({ note, cats: src.cats, items }, null, 1),
    'utf8'
  );
  console.log(id + ': ' + items.length + ' 条，未匹配 ' + missing.length + (missing.length ? ' -> ' + [...new Set(missing)].join(', ') : ''));
}
