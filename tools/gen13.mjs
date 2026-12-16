import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const site = path.join(root, 'UI component library/13');
const meta = JSON.parse(fs.readFileSync(path.join(root, 'src13/meta.json'), 'utf8'));
const descs = JSON.parse(fs.readFileSync(path.join(root, 'tools/desc-13.json'), 'utf8'));

const page = (slug, cn, desc) => `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rive · ${slug}</title>
<style>
  html, body { margin: 0; height: 100%; background: transparent; }
  body { display: grid; place-items: center; font: 13px/1.5 -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; color: #8b8b93; }
  canvas { width: min(100%, 420px); height: auto; max-height: 100%; }
  .note { position: absolute; left: 12px; bottom: 10px; font-size: 11px; letter-spacing: .12em; opacity: .5; }
</style>
</head>
<body>
<canvas id="c" width="600" height="600"></canvas>
<span class="note">${cn} · .riv 官方运行时</span>
<script src="../vendor/rive.js"></script>
<script>
  new rive.Rive({
    src: "../assets/${slug}.riv",
    canvas: document.getElementById("c"),
    autoplay: true,
    stateMachines: "State Machine 1",
    layout: new rive.Layout({ fit: rive.Fit.Contain, alignment: rive.Alignment.Center }),
    onLoadError: () => {
      new rive.Rive({
        src: "../assets/${slug}.riv",
        canvas: document.getElementById("c"),
        autoplay: true,
        layout: new rive.Layout({ fit: rive.Fit.Contain, alignment: rive.Alignment.Center }),
      });
    },
  });
</script>
</body>
</html>
`;

const snippet = (slug) => `<!-- Rive 官方运行时 + ${slug}.riv -->
<canvas id="c" width="600" height="600"></canvas>
<script src="vendor/rive.js"></script>
<script>
new rive.Rive({
  src: "assets/${slug}.riv",
  canvas: document.getElementById("c"),
  autoplay: true,
  stateMachines: "State Machine 1",       // 没有状态机时去掉这行
  layout: new rive.Layout({ fit: rive.Fit.Contain, alignment: rive.Alignment.Center }),
});
</script>

<!-- 依赖：@rive-app/canvas（UMD 版 rive.js + rive.wasm，已放在 13/vendor/）
     资源来源：https://github.com/${meta.find((m) => m.slug === slug)?.repo || 'rive-app'} -->
`;

fs.mkdirSync(path.join(site, 'components'), { recursive: true });
const cats = [];
const items = [];
for (const m of meta) {
  const d = descs[m.slug] || {};
  const catCn = d.cat || '其他';
  if (!cats.find((c) => c.key === catCn)) cats.push({ key: catCn, cn: catCn });
  fs.writeFileSync(path.join(site, 'components', m.slug + '.html'), page(m.slug, d.cn || m.slug, d.desc || ''), 'utf8');
  items.push({
    key: m.slug,
    name: m.slug,
    compCn: d.cn || m.slug,
    descCn: d.desc || '',
    cat: catCn,
    catCn,
    comp: 'rive',
    file: 'components/' + m.slug + '.html',
    url: 'components/' + m.slug + '.html',
    src: snippet(m.slug),
  });
}
fs.mkdirSync(path.join(site, 'build'), { recursive: true });
fs.writeFileSync(path.join(site, 'build/gallery.json'), JSON.stringify({ cats, items }, null, 1), 'utf8');
console.log('13:', items.length, 'files,', cats.length, 'cats');
