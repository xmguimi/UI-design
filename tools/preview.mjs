import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI component library';
const PORT = Number(process.argv[2] || 5180);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.md': 'text/markdown; charset=utf-8'
};

const send = (res, code, body, type) => {
  res.writeHead(code, { 'Content-Type': type || 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body);
};

http
  .createServer((req, res) => {
    let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    if (urlPath.endsWith('/')) urlPath += 'index.html';

    const safe = path.resolve(ROOT, '.' + (urlPath.startsWith('/') ? urlPath : '/' + urlPath));
    if (!safe.startsWith(path.resolve(ROOT))) return send(res, 403, 'forbidden');

    let target = safe;
    if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
      // /14/ 这种：站点内容在 14/site/ 时按 02 的结构取 site 下的 index
      const m = urlPath.match(/^\/(\d{2})\/(.*)$/);
      if (m) {
        const alt = path.resolve(ROOT, m[1], 'site', m[2] || 'index.html');
        if (fs.existsSync(alt) && fs.statSync(alt).isFile()) target = alt;
      }
    }
    if (!fs.existsSync(target) || !fs.statSync(target).isFile()) return send(res, 404, 'not found: ' + urlPath);

    const type = MIME[path.extname(target).toLowerCase()] || 'application/octet-stream';
    send(res, 200, fs.readFileSync(target), type);
  })
  .listen(PORT, '127.0.0.1', () => console.log('preview on http://127.0.0.1:' + PORT + '/'));
