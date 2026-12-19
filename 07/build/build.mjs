import fs from 'node:fs';
import path from 'node:path';
import esbuild from 'esbuild';

const repo = process.argv[2];
const nodeDir = process.argv[3];

// 规范化 demo 的相对引用，统一成 @/ 别名
const demosDir = path.join(repo, 'demos');
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.tsx')) {
      let s = fs.readFileSync(p, 'utf8');
      const out = s
        .replace(/\.\.\/\.\.\/\.\.\/components\//g, '@/components/')
        .replace(/\.\.\/\.\.\/components\//g, '@/components/')
        .replace(/\.\.\/\.\.\/\.\.\/lib\//g, '@/lib/')
        .replace(/\.\.\/\.\.\/lib\//g, '@/lib/');
      if (out !== s) fs.writeFileSync(p, out, 'utf8');
    }
  }
};
walk(demosDir);

const withExt = (base) => {
  for (const ext of ['.tsx', '.ts', '/index.tsx', '/index.ts']) {
    if (fs.existsSync(base + ext)) return base + ext;
  }
  return base;
};

await esbuild.build({
  entryPoints: [path.join(repo, 'build', 'entry.tsx')],
  outfile: path.join(repo, 'dist', 'app.js'),
  bundle: true,
  format: 'iife',
  jsx: 'automatic',
  loader: { '.tsx': 'tsx', '.ts': 'ts' },
  define: { 'process.env.NODE_ENV': '"production"' },
  minify: true,
  logLevel: 'error',
  nodePaths: [path.join(nodeDir, 'node_modules')],
  plugins: [
    {
      name: 'at-alias',
      setup(build) {
        build.onResolve({ filter: /^@\// }, (args) => ({
          path: withExt(path.join(repo, args.path.slice(2))),
        }));
      },
    },
  ],
});

console.log('bundled -> ' + path.join(repo, 'dist', 'app.js'));
