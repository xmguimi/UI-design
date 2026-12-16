// 接收浏览器 POST 的小文件（用于绕过站点对脚本请求 429 的限制）
import http from 'http';
import fs from 'fs';
import path from 'path';

const DIR = path.resolve('src17');
fs.mkdirSync(DIR, { recursive: true });
const PORT = Number(process.argv[2] || 5191);

http.createServer((req, res) => {
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': '*',
    'Access-Control-Allow-Methods': 'POST,GET,OPTIONS',
  };
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/ping') { res.writeHead(200, cors); return res.end('ok'); }
  if (u.pathname === '/file') {
    const name = (u.searchParams.get('name') || '').replace(/[^\w.\-]/g, '_');
    const p = path.join(DIR, name);
    if (!fs.existsSync(p)) { res.writeHead(404, cors); return res.end('no'); }
    res.writeHead(200, { ...cors, 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end(fs.readFileSync(p));
  }
  if (u.pathname === '/save') {
    const name = (u.searchParams.get('name') || 'dump.txt').replace(/[^\w.\-]/g, '_');
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const buf = Buffer.concat(chunks);
      fs.writeFileSync(path.join(DIR, name), buf);
      res.writeHead(200, { ...cors, 'Content-Type': 'text/plain' });
      res.end('saved ' + buf.length);
      console.log('saved', name, buf.length);
    });
    return;
  }
  res.writeHead(404, cors); res.end('no');
}).listen(PORT, () => console.log('sink on', PORT));
