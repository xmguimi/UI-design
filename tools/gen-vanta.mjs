import fs from 'node:fs';
import path from 'node:path';

const SRC = path.join(process.env.TEMP, 'vanta', 'package', 'dist');
const THREE = path.join(process.env.TEMP, 'vanta', 'three-x', 'package', 'build', 'three.min.js');
const ROOT = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI component library/24';

const EFFECTS = [
  { key: 'birds', cn: '飞鸟', opts: { backgroundColor: 0x0a0a0a, color1: 0x1a1a1a, color2: 0x2a2a2a, colorMode: 'variance', birdSize: 1.4, wingSpan: 22, speedLimit: 4, separation: 24, alignment: 22, cohesion: 24, quantity: 3 } },
  { key: 'cells', cn: '细胞', opts: { color1: 0x111111, color2: 0x2b2b2b, size: 1.6, speed: 1.2 } },
  { key: 'clouds', cn: '云层', opts: { backgroundColor: 0x0b0b0c, skyColor: 0x14161a, cloudColor: 0x3a3d44, cloudShadowColor: 0x08090b, sunColor: 0xf5f5f4, sunGlareColor: 0x9a9a9a, sunlightColor: 0x8a8a8a, speed: 0.9 } },
  { key: 'clouds2', cn: '云海', opts: { backgroundColor: 0x0b0b0c, skyColor: 0x101216, cloudColor: 0x2a2d33, speed: 0.8 } },
  { key: 'dots', cn: '点阵', opts: { color: 0x2f2f2f, color2: 0x111111, backgroundColor: 0xfafafa, size: 3.2, spacing: 32, showLines: true } },
  { key: 'fog', cn: '迷雾', opts: { highlightColor: 0x7f7f7f, midtoneColor: 0x333333, lowlightColor: 0x0a0a0a, baseColor: 0x0a0a0a, blurFactor: 0.6, speed: 1.1, zoom: 1 } },
  { key: 'globe', cn: '地球网络', opts: { color: 0x3f3f46, color2: 0x0f0f10, size: 0.9, backgroundColor: 0x050506 } },
  { key: 'halo', cn: '光晕', opts: { backgroundColor: 0x050506, baseColor: 0x2a2a2e, size: 1.6, amplitudeFactor: 1.2, xOffset: 0, yOffset: 0 } },
  { key: 'net', cn: '网格', opts: { color: 0x4a4a4a, backgroundColor: 0x050506, points: 10, maxDistance: 22, spacing: 18, showDots: true } },
  { key: 'rings', cn: '圆环', opts: { color: 0x333333, backgroundColor: 0x050506 } },
  { key: 'ripple', cn: '涟漪', opts: { color: 0x2e2e2e, backgroundColor: 0x050506, waveHeight: 42, waveSpeed: 0.9, zoom: 1 } },
  { key: 'topology', cn: '拓扑', opts: { color: 0x4a4a4a, backgroundColor: 0x050506 } },
  { key: 'trunk', cn: '枝干', opts: { color: 0x3a3a3a, backgroundColor: 0x050506, spacing: 0, chaos: 1 } },
  { key: 'waves', cn: '波浪', opts: { color: 0x2b2b2f, shininess: 26, waveHeight: 20, waveSpeed: 0.7, zoom: 1 } }
];

fs.rmSync(path.join(ROOT, 'vendor'), { recursive: true, force: true });
fs.rmSync(path.join(ROOT, 'components'), { recursive: true, force: true });
fs.mkdirSync(path.join(ROOT, 'vendor'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'components', '背景'), { recursive: true });

fs.copyFileSync(THREE, path.join(ROOT, 'vendor', 'three.min.js'));
for (const e of EFFECTS) {
  fs.copyFileSync(path.join(SRC, `vanta.${e.key}.min.js`), path.join(ROOT, 'vendor', `vanta.${e.key}.min.js`));
}

const html = (e) => `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vanta ${e.cn}</title>
<style>
  html, body { margin: 0; height: 100%; background: #050506; overflow: hidden; }
  #v { position: fixed; inset: 0; }
</style>
</head>
<body>
<div id="v"></div>
<script src="./vendor/three.min.js"></script>
<script src="./vendor/vanta.${e.key}.min.js"></script>
<script>
  VANTA.${e.key.toUpperCase()}({
    el: '#v',
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 120,
    minWidth: 120,
    scale: 1,
    scaleMobile: 1,
    ${Object.entries(e.opts).map(([k, v]) => `${k}: ${typeof v === 'string' ? `'${v}'` : v}`).join(',\n    ')}
  });
</script>
</body>
</html>
`;

for (const e of EFFECTS) {
  fs.writeFileSync(path.join(ROOT, 'components', '背景', `vanta-${e.key}.html`), html(e), 'utf8');
}

console.log(`vanta: ${EFFECTS.length} effects, three.js + ${EFFECTS.length} effect scripts vendored`);
