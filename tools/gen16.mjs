import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const site = path.join(root, 'UI component library/16');
const tpls = JSON.parse(fs.readFileSync(path.join(root, 'src16/templates.json'), 'utf8'));
const meta = JSON.parse(fs.readFileSync(path.join(root, 'src16/meta.json'), 'utf8'));
const metaBySlug = Object.fromEntries(meta.map((m) => [m.slug, m]));

// vendor 播放器
const vendor = path.join(site, 'vendor');
fs.mkdirSync(vendor, { recursive: true });
fs.copyFileSync(path.join(root, 'build16/node_modules/@dotlottie/player-component/dist/dotlottie-player.js'), path.join(vendor, 'dotlottie-player.js'));

function page(t, m) {
  const bg = t.bg || '#ffffff';
  const w = m ? m.w : 400, h = m ? m.h : 400;
  const ratio = (w && h) ? (h / w) : 1;
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.name} · Lottielab</title>
<style>
  html, body { margin: 0; height: 100%; background: ${bg}; }
  body { display: flex; align-items: center; justify-content: center; overflow: hidden; }
  dotlottie-player { width: 100%; height: 100%; }
  .wrap { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
</style>
</head>
<body>
<div class="wrap">
  <dotlottie-player src="../../assets/${t.slug}.lottie" background="transparent" speed="1" style="width:100%;height:100%;max-height:100%;" loop autoplay></dotlottie-player>
</div>
<script src="../../vendor/dotlottie-player.js"></script>
</body>
</html>
`;
}

// 组件页：components/<catCn>/<slug>.html
const items = [];
for (const t of tpls) {
  const m = metaBySlug[t.slug] || null;
  const catDir = t.catCn || '模板';
  const dir = path.join(site, 'components', catDir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, t.slug + '.html'), page(t, m), 'utf8');

  const dur = m ? (m.op / m.fr) : 0;
  const size = m ? `${m.w}×${m.h}` : '';
  const name = t.name.replace(/\s*\|\s*/g, ' · ');
  items.push({
    key: t.slug,
    cat: catDir,
    catCn: catDir,
    file: t.slug + '.html',
    name,
    compCn: name,
    descCn: `${catDir}模板 · ${dur ? dur.toFixed(1) + 's 时长 · ' : ''}${size}${m ? ' · ' + m.layers + ' 图层' : ''}，可下载 .lottie 直接嵌入网页`,
    url: 'components/' + encodeURIComponent(catDir) + '/' + t.slug + '.html',
    src: `<!-- Lottielab 官方 dotLottie 模板：${t.name} -->\n<dotlottie-player src="./${t.slug}.lottie" background="transparent" speed="1" loop autoplay></dotlottie-player>\n<script src="vendor/dotlottie-player.js"></script>\n\n<!-- 资源文件：assets/${t.slug}.lottie（dotLottie 包，内含 animations/*.json） -->\n<!-- 官方页面：https://lottielab.com/template/${t.slug} -->`,
  });
}

const cats = [...new Set(items.map((i) => i.cat))].map((c) => ({ key: c, cn: c }));
fs.mkdirSync(path.join(site, 'build'), { recursive: true });
fs.writeFileSync(path.join(site, 'build/gallery.json'), JSON.stringify({ note: 'dotLottie 官方模板，动画资源已下载到 assets/，页面用 @dotlottie/player-component 播放', cats, items }, null, 1), 'utf8');
console.log('items:', items.length, 'cats:', cats.map((c) => c.cn).join('/'));
