import fs from 'node:fs';
import path from 'node:path';

const REPO = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const ROOT = path.join(REPO, 'UI component library', '27');
const DIST = path.join(REPO, 'build27', 'node_modules', '@tabler', 'core', 'dist');
const PAGES = path.join(ROOT, 'pages');
const ASSETS = path.join(PAGES, 'assets');
fs.mkdirSync(ASSETS, { recursive: true });

const get = async (url, asText = true) => {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(90000) });
      if (r.ok) return asText ? await r.text() : Buffer.from(await r.arrayBuffer());
    } catch (e) {}
  }
  throw new Error('fetch fail ' + url);
};

let html = await get('https://preview.tabler.io/');

// 预置样式脚本
const demoCss = await get('https://preview.tabler.io/preview/css/demo.min.css');
fs.writeFileSync(path.join(ASSETS, 'demo.min.css'), demoCss, 'utf8');
for (const [src, dst] of [
  ['css/tabler-flags.min.css', 'tabler-flags.min.css'],
  ['css/tabler-vendors.min.css', 'tabler-vendors.min.css'],
  ['css/tabler-themes.min.css', 'tabler-themes.min.css'],
  ['js/tabler-theme.min.js', 'tabler-theme.min.js'],
  ['js/tabler-vector-map.min.js', 'tabler-vector-map.min.js'],
  ['js/maps/world.js', 'world.js']
]) {
  fs.copyFileSync(path.join(DIST, src), path.join(ASSETS, dst));
}
fs.copyFileSync(path.join(DIST, 'libs', 'apexcharts', 'dist', 'apexcharts.min.js'), path.join(ASSETS, 'apexcharts.min.js'));

// 路径本地化
html = html
  .replaceAll('./dist/css/tabler.min.css', '../vendor/tabler.min.css')
  .replaceAll('./dist/css/tabler-flags.min.css', './assets/tabler-flags.min.css')
  .replaceAll('./dist/css/tabler-vendors.min.css', './assets/tabler-vendors.min.css')
  .replaceAll('./dist/css/tabler-themes.min.css', './assets/tabler-themes.min.css')
  .replaceAll('./preview/css/demo.min.css', './assets/demo.min.css')
  .replaceAll('./dist/js/tabler.min.js', '../vendor/tabler.min.js')
  .replaceAll('./dist/js/tabler-theme.min.js', './assets/tabler-theme.min.js')
  .replaceAll('./dist/js/tabler-vector-map.min.js', './assets/tabler-vector-map.min.js')
  .replaceAll('./dist/libs/apexcharts/dist/apexcharts.min.js', './assets/apexcharts.min.js')
  .replaceAll('./dist/js/maps/world.js', './assets/world.js')
  .replaceAll('href="./static/', 'href="https://preview.tabler.io/static/')
  .replaceAll('src="./static/', 'src="https://preview.tabler.io/static/')
  .replace(/<script[^>]*data-domain[^>]*><\/script>/g, '')
  .replace(/<script[^>]*plausible[^>]*><\/script>/g, '');

fs.writeFileSync(path.join(PAGES, 'dashboard.html'), html, 'utf8');
console.log('dashboard.html', html.length, 'bytes');
