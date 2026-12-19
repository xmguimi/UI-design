import fs from 'node:fs';
import path from 'node:path';

// 在仓库根执行：node "UI component library/05/build/build.mjs"
// 依赖：react@19 react-dom@19 esbuild motion radix-ui react-aria-components embla-carousel-react
//       input-otp next-themes sonner recharts class-variance-authority clsx tailwind-merge @floating-ui/react
const ROOT = path.resolve(process.cwd(), 'UI component library/05');
const NM = process.env.NODE_MODULES || path.resolve(process.cwd(), 'node_modules');
const OUTDIR = path.join(ROOT, 'dist');
fs.mkdirSync(OUTDIR, { recursive: true });
const esbuild = (await import('file:///' + NM.replace(/\\/g, '/') + '/esbuild/lib/main.js')).default;

const SHIM = path.join(ROOT, 'shim');

const tryExt = (base) => {
  for (const c of [base, base + '.tsx', base + '.ts', base + '.jsx', base + '.js', base + '/index.tsx', base + '/index.ts']) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
};

const demoDir = path.join(ROOT, 'demos', 'animate-ui');
const all = fs.readdirSync(demoDir).filter((f) => f.endsWith('.tsx')).map((f) => ({ key: 'animate-ui/' + f.replace(/\.tsx$/, ''), file: f }));

const buildEntry = (active) => {
  const imports = active.map((d, i) => `import D${i} from './demos/animate-ui/${d.file.replace(/\.tsx$/, '')}';`).join('\n');
  const map = active.map((d, i) => `  ${JSON.stringify(d.key)}: D${i},`).join('\n');
  fs.writeFileSync(
    path.join(ROOT, 'entry.gen.tsx'),
    `import React, { Component } from 'react';
import { createRoot } from 'react-dom/client';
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
`
  );
};

const runBuild = () => esbuild.build({
  entryPoints: [path.join(ROOT, 'entry.gen.tsx')],
  bundle: true, write: false, format: 'iife', target: 'es2020', minify: true, jsx: 'automatic',
  loader: { '.js': 'jsx', '.png': 'dataurl', '.svg': 'dataurl', '.css': 'css' },
  nodePaths: [NM],
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'silent',
  plugins: [{
    name: 'alias',
    setup(b) {
      b.onResolve({ filter: /^@animate-ui\/react\// }, (a) => ({ path: tryExt(path.join(ROOT, 'anim', a.path.replace('@animate-ui/react/', ''))) || a.path }));
      b.onResolve({ filter: /^@\/registry\// }, (a) => ({ path: tryExt(path.join(ROOT, 'components', a.path.replace('@/registry/', ''))) || a.path }));
      b.onResolve({ filter: /^@\/components\/ui\/button$/ }, () => ({ path: path.join(SHIM, 'button.tsx') }));
      b.onResolve({ filter: /^@\/components\/ui\/card$/ }, () => ({ path: path.join(SHIM, 'card.tsx') }));
      b.onResolve({ filter: /^@\/hooks\/use-highlighted-code$/ }, () => ({ path: path.join(SHIM, 'use-highlighted-code.ts') }));
      b.onResolve({ filter: /^cn$/ }, () => ({ path: path.join(SHIM, 'cn.ts') }));
      b.onResolve({ filter: /^next\/navigation$/ }, () => ({ path: path.join(SHIM, 'navigation.ts') }));
      b.onResolve({ filter: /^next\/image$/ }, () => ({ path: path.join(SHIM, 'image.tsx') }));
      b.onResolve({ filter: /^next\/link$/ }, () => ({ path: path.join(SHIM, 'link.tsx') }));
    }
  }],
  outdir: OUTDIR
});

let active = all.slice();
const excluded = new Map();
for (let attempt = 0; attempt < 60; attempt++) {
  buildEntry(active);
  try {
    const res = await runBuild();
    let js = '', css = '';
    for (const f of res.outputFiles) { if (f.path.endsWith('.js')) js = f.text; if (f.path.endsWith('.css')) css = f.text; }
    fs.writeFileSync(path.join(OUTDIR, 'app.js'), js);
    fs.writeFileSync(path.join(OUTDIR, 'app.css'), css);
    fs.writeFileSync(path.join(OUTDIR, 'demos.json'), JSON.stringify(active.map((d) => d.key)));
    fs.writeFileSync(path.join(ROOT, 'build', 'excluded.json'), JSON.stringify([...excluded.entries()], null, 1));
    console.log('OK demos=' + active.length + ' excluded=' + excluded.size + ' js=' + Math.round(js.length / 1024) + 'KB');
    break;
  } catch (e) {
    const errs = (e.errors || []).filter((x) => x.location && x.location.file);
    if (!errs.length) { console.error('unmapped', JSON.stringify(e.errors || e).slice(0, 400)); break; }
    let dropped = 0;
    for (const err of errs) {
      const base = path.basename(err.location.file.replace(/\\/g, '/'));
      let victim = active.filter((d) => d.file === base);
      if (!victim.length) {
        const comp = base.replace(/\.tsx?$/, '');
        victim = active.filter((d) => fs.readFileSync(path.join(demoDir, d.file), 'utf8').includes(comp));
      }
      for (const v of victim) { if (!excluded.has(v.key)) { excluded.set(v.key, err.text.slice(0, 110)); dropped++; } }
    }
    if (!dropped) { console.error('stuck', JSON.stringify(errs.slice(0, 4).map((x) => x.location.file + ' :: ' + x.text))); break; }
    active = active.filter((d) => !excluded.has(d.key));
  }
}
