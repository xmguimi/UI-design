import fs from 'node:fs';
import path from 'node:path';

const repo = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI component library/11';
const nodeDir = 'C:/Users/Administrator/AppData/Local/Doubao/User Data/Default/.doubao/agent_mode/workspace/.sessions/38459956009240834/agents/m_0cwreRWIUqf/build11';

const esbuild = (await import('file:///' + nodeDir.replace(/\\/g, '/') + '/node_modules/esbuild/lib/main.js')).default;

const withExt = (base) => {
  for (const ext of ['.tsx', '.ts', '.jsx', '.js', '/index.tsx', '/index.ts']) {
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
  loader: { '.tsx': 'tsx', '.ts': 'ts', '.jsx': 'jsx' },
  define: { 'process.env.NODE_ENV': '"production"' },
  minify: true,
  logLevel: 'error',
  nodePaths: [path.join(nodeDir, 'node_modules')],
  plugins: [
    {
      name: 'at-alias',
      setup(build) {
        build.onResolve({ filter: /^@\// }, (args) => ({ path: withExt(path.join(repo, args.path.slice(2))) }));
      },
    },
  ],
});

console.log('bundled -> dist/app.js ' + Math.round(fs.statSync(path.join(repo, 'dist', 'app.js')).size / 1024) + 'KB');
