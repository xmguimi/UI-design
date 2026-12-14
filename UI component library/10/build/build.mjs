import fs from 'node:fs';
import path from 'node:path';

const W = 'C:/Users/Administrator/AppData/Local/Doubao/User Data/Default/.doubao/agent_mode/workspace/.sessions/38459956009240834/agents/m_0cwreRWIUqf';
const SRC = W + '/src10';
const NM = W + '/build10/node_modules';
const esbuild = (await import('file:///' + NM + '/esbuild/lib/main.js')).default;
const OUTDIR = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI component library/10/dist';
fs.mkdirSync(OUTDIR, { recursive: true });

const demos = JSON.parse(fs.readFileSync(SRC + '/demos.json', 'utf8'));
const demoText = new Map();
for (const d of demos) demoText.set(d.key, fs.readFileSync(SRC + '/demos/' + d.file, 'utf8'));

const excluded = new Map();
for (const k of ['many'] ) {} // noop

const buildEntry = (active) => {
  const imports = active.map((d, i) => `import D${i} from './demos/${d.file.replace(/\.tsx$/, '')}';`).join('\n');
  const map = active.map((d, i) => `  ${JSON.stringify(d.key)}: D${i},`).join('\n');
  const root = fs.existsSync(SRC + '/root.html') ? '' : '';
  const entry = `import React, { Component } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { TextPlugin } from 'gsap/TextPlugin';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, DrawSVGPlugin, MotionPathPlugin, TextPlugin, useGSAP);
window.__gsap = gsap;
window.__ST = ScrollTrigger;
${imports}

const DEMOS = {
${map}
};

class Boundary extends Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(e) { return { err: e }; }
  componentDidCatch(e) { console.error(e); }
  render() { return this.state.err ? <div style={{padding:16,font:'12px/1.5 monospace',color:'#b00'}}>ERROR: {String((this.state.err && this.state.err.message) || this.state.err)}</div> : this.props.children; }
}

const key = new URLSearchParams(location.search).get('c') || Object.keys(DEMOS)[0];
const C = DEMOS[key];
const el = document.getElementById('root');
if (!C) el.textContent = '未知示例: ' + key;
else createRoot(el).render(<Boundary><C /></Boundary>);
`;
  fs.writeFileSync(SRC + '/entry.gen.tsx', entry);
  return entry;
};

const runBuild = async () => {
  const res = await esbuild.build({
    entryPoints: [SRC + '/entry.gen.tsx'],
    bundle: true, write: false, format: 'iife', target: 'es2020', minify: true, jsx: 'automatic',
    loader: { '.js': 'jsx', '.png': 'dataurl', '.jpg': 'dataurl', '.jpeg': 'dataurl', '.svg': 'dataurl', '.gif': 'dataurl', '.glb': 'dataurl', '.mp4': 'dataurl', '.woff': 'dataurl', '.woff2': 'dataurl' },
    nodePaths: [NM],
    define: { 'process.env.NODE_ENV': '"production"' },
    logLevel: 'silent',
    outdir: OUTDIR
  });
  return res;
};

let active = demos.slice();
let attempt = 0;
while (attempt < 40) {
  attempt++;
  buildEntry(active);
  try {
    const res = await runBuild();
    let js = '', css = '';
    for (const f of res.outputFiles) { if (f.path.endsWith('.js')) js = f.text; if (f.path.endsWith('.css')) css = f.text; }
    fs.writeFileSync(path.join(OUTDIR, 'app.js'), js);
    fs.writeFileSync(path.join(OUTDIR, 'app.css'), css);
    // 源码数据
    const data = active.map((d) => ({ key: d.key, code: d.code || '' }));
    fs.writeFileSync(path.join(OUTDIR, 'demos.json'), JSON.stringify(data));
    fs.writeFileSync(SRC + '/excluded10.json', JSON.stringify([...excluded.entries()], null, 1));
    console.log('OK demos=' + active.length + ' excluded=' + excluded.size + ' js=' + Math.round(js.length / 1024) + 'KB css=' + Math.round(css.length / 1024) + 'KB');
    break;
  } catch (e) {
    const errs = (e.errors || []).filter((x) => x.location && x.location.file);
    if (!errs.length) { console.error('unmapped error', JSON.stringify(e.errors || e).slice(0, 600)); break; }
    let dropped = 0;
    for (const err of errs) {
      const f = err.location.file.replace(/\\/g, '/');
      const base = path.basename(f);
      let victim = active.filter((d) => d.file === base || ('src10/demos/' + d.file) === f);
      if (!victim.length) {
        const comp = path.basename(f).replace(/\.tsx?$/, '').toLowerCase();
        victim = active.filter((d) => demoText.get(d.key).toLowerCase().includes("'" + comp) || demoText.get(d.key).toLowerCase().includes('/' + comp + "'"));
      }
      for (const v of victim) {
        if (excluded.has(v.key)) continue;
        excluded.set(v.key, err.text.slice(0, 120));
        dropped++;
      }
    }
    if (!dropped) { console.error('stuck on', JSON.stringify(errs.slice(0, 3).map((x) => x.location.file + ' ' + x.text))); break; }
    active = active.filter((d) => !excluded.has(d.key));
  }
}
console.log('excluded keys:', [...excluded.keys()].join(', '));

