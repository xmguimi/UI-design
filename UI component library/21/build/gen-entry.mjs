import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI component library/21';
const exRoot = path.join(ROOT, 'components/inspira/examples');
const skipPath = path.join(ROOT, 'build/skip.json');
const skip = fs.existsSync(skipPath) ? JSON.parse(fs.readFileSync(skipPath, 'utf8')) : [];

const entries = [];
for (const dir of fs.readdirSync(exRoot).sort()) {
  const full = path.join(exRoot, dir);
  if (!fs.statSync(full).isDirectory()) continue;
  for (const f of fs.readdirSync(full).filter((x) => x.endsWith('.vue')).sort()) {
    const rel = dir + '/' + f;
    if (skip.includes(rel)) continue;
    entries.push({ cat: dir, file: f, key: dir + '/' + f.replace(/\.vue$/, '') });
  }
}

const imports = entries
  .map((e, i) => `import D${i} from '@/components/inspira/examples/${e.key}.vue';`)
  .join('\n');
const regs = entries.map((e, i) => `  ${JSON.stringify(e.key)}: D${i},`).join('\n');

const code = `import { createApp } from 'vue';
${imports}

const DEMOS = {
${regs}
};

(window).__DEMOS = DEMOS;
(window).__DEMO_KEYS = Object.keys(DEMOS);

const key = new URLSearchParams(location.search).get('c');
const App = key ? DEMOS[key] : null;
const mount = document.getElementById('root');
if (mount) {
  if (App) {
    const app = createApp(App);
    app.config.errorHandler = (err) => {
      const pre = document.createElement('pre');
      pre.style.cssText = 'font:12px ui-monospace,monospace;color:#c00;white-space:pre-wrap;padding:8px';
      pre.textContent = 'ERROR: ' + String((err && err.stack) || err);
      mount.innerHTML = '';
      mount.appendChild(pre);
    };
    app.mount(mount);
  } else {
    mount.textContent = '未知示例：' + key;
  }
}
`;

fs.writeFileSync(path.join(ROOT, 'build/entry.ts'), code, 'utf8');
fs.writeFileSync(
  path.join(ROOT, 'build/demos.json'),
  JSON.stringify(entries.map((e) => ({ cat: e.cat, file: e.file, key: e.key })), null, 2),
  'utf8'
);
console.log('inspira demos: ' + entries.length + ' across ' + new Set(entries.map((e) => e.cat)).size + ' components');
