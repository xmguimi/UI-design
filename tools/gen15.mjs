import fs from 'node:fs';
import path from 'node:path';

const REPO = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const LIB = path.join(REPO, 'UI component library');
const ROOT = path.join(LIB, '15');
const SCENES = path.join(ROOT, 'media', 'scenes');
const SDK_SRC = path.join(REPO, 'build15', 'node_modules', 'unicornstudio', 'sdk');
const SDK_DST = path.join(ROOT, 'sdk');

// 手写中文名 / 简介 / 分类
const DESC = JSON.parse(fs.readFileSync(path.join(REPO, 'tools', 'desc-15.json'), 'utf8'));

const CATS = [
  { key: 'gradient', cn: '渐变与光影' },
  { key: 'shape3d', cn: '3D 与形体' },
  { key: 'type', cn: '文字与排版' },
  { key: 'image', cn: '图像与辉光' }
];

// 拷贝 SDK
fs.mkdirSync(SDK_DST, { recursive: true });
for (const f of ['unicornStudio.js', 'model-renderer.js', 'three-bundle.js']) {
  const p = path.join(SDK_SRC, f);
  if (fs.existsSync(p)) fs.copyFileSync(p, path.join(SDK_DST, f));
}

const files = fs.readdirSync(SCENES).filter((f) => f.endsWith('.json'));
const items = [];
const report = [];

for (const f of files) {
  const id = f.replace(/\.json$/, '');
  const raw = fs.readFileSync(path.join(SCENES, f), 'utf8');
  const j = JSON.parse(raw);
  const d = DESC[id];
  if (!d) {
    report.push('MISSING desc ' + id);
    continue;
  }
  const presets = (j.variables && j.variables.presets) || [];
  const demo = './components/' + id + '.html';
  const q = (v) => (v ? demo + '?v=' + encodeURIComponent(v) : demo);
  const variants =
    presets.length > 1
      ? presets.map((p) => ({
          k: id + '--' + String(p.name).replace(/\s+/g, '_'),
          label: p.name,
          url: q(p.name)
        }))
      : [{ k: id, label: '默认', url: q() }];

  const snippetFor = (presetName) =>
    `<!-- ${d.cn} · 官方场景 ${id}（Unicorn Studio） -->\n` +
    `<div id="scene" style="width:100%;height:100vh"></div>\n` +
    `<script type="module">\n` +
    `  import * as UnicornStudio from './sdk/unicornStudio.js';\n\n` +
    `  UnicornStudio.addScene({\n` +
    `    element: document.querySelector('#scene'),\n` +
    `    filePath: './media/scenes/${id}.json',\n` +
    (presetName ? `    variant: '${presetName}',\n` : '') +
    `    scale: 1,\n` +
    `    dpi: 1.5,\n` +
    `    fps: 60,\n` +
    `    lazyLoad: false,\n` +
    `    production: false\n` +
    `  });\n` +
    `</script>`;

  const snippet = snippetFor(presets.length > 1 ? presets[0].name : '');
  for (const v of variants) {
    v.src = snippetFor(v.label === '默认' ? '' : v.label);
  }

  // 每个场景一个可独立打开的演示页
  fs.mkdirSync(path.join(ROOT, 'components'), { recursive: true });
  const page = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${d.cn} · Unicorn Studio</title>
<style>
  html,body{margin:0;height:100%;background:#0b0b0c;overflow:hidden}
  #scene{position:fixed;inset:0}
  .tag{position:fixed;left:12px;bottom:12px;font:11px/1.6 ui-monospace,monospace;color:#9a9a9a;background:rgba(0,0,0,.45);padding:4px 8px;border-radius:6px;letter-spacing:.02em}
</style>
</head>
<body>
<div id="scene"></div>
<span class="tag">Unicorn Studio · ${id}</span>
<script type="module">
  import * as UnicornStudio from '../sdk/unicornStudio.js';
  const params = new URLSearchParams(location.search);
  const variant = params.get('v') || undefined;
  UnicornStudio.addScene({
    element: document.querySelector('#scene'),
    filePath: '../media/scenes/${id}.json',
    ${presets.length > 1 ? 'initialVariant: variant,' : ''}
    scale: 1,
    dpi: 1.5,
    fps: 60,
    lazyLoad: false,
    production: false
  }).catch((e) => {
    document.body.insertAdjacentHTML('beforeend', '<pre style="color:#f66;position:fixed;left:8px;top:8px;font:11px monospace;white-space:pre-wrap">' + e.message + '</pre>');
  });
</script>
</body>
</html>`;
  fs.writeFileSync(path.join(ROOT, 'components', id + '.html'), page, 'utf8');

  const layers = (j.layers || []).map((l) => l.type || l.layerType).filter(Boolean);
  items.push({
    key: id,
    name: j.projectName || j.sceneName || id,
    compCn: d.cn,
    descCn: d.desc,
    cat: d.cat,
    catCn: (CATS.find((c) => c.key === d.cat) || {}).cn || d.cat,
    url: './components/' + id + '.html',
    src: snippet + '\n\n/* ===== 场景 JSON 全文（' + Math.round(Buffer.byteLength(raw) / 1024) + 'KB，图层：' + layers.join(' / ') + '） ===== */\n' + raw,
    variants: variants.length > 1 ? variants : undefined
  });
}

const payload = {
  items,
  cats: CATS.filter((c) => items.some((i) => i.cat === c.key)),
  note: '12 个官方公开场景（含 Light/Dark 等变体）＋ 本地 SDK，纯离线可渲染；源码为完整场景 JSON，可自行改色改文案。'
};
fs.mkdirSync(path.join(ROOT, 'build'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'build', 'gallery.json'), JSON.stringify(payload, null, 2), 'utf8');
console.log('items=' + items.length + ' cats=' + payload.cats.map((c) => c.key + ':' + items.filter((i) => i.cat === c.key).length).join(' '));
if (report.length) console.log(report.join('\n'));
