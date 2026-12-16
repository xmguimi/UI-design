import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const cands = JSON.parse(fs.readFileSync(path.join(root, 'src13-candidates.json'), 'utf8'));
const outDir = path.join(root, 'UI component library/13/assets');
fs.mkdirSync(outDir, { recursive: true });

// 按 basename 去重，优先 rive-flutter/rive-react 的示例资源
const prefer = { 'rive-app/rive-react': 0, 'rive-app/rive-flutter': 1, 'rive-app/rive-react-native': 2, 'rive-app/rive-android': 3 };
const seen = new Map();
for (const c of cands) {
  const prev = seen.get(c.base);
  if (!prev || prefer[c.repo] < prefer[prev.repo]) seen.set(c.base, c);
}
let list = [...seen.values()].sort((a, b) => a.base.localeCompare(b.base));

const UA = 'Mozilla/5.0';
const token = process.env.GH_TOKEN || '';
const headers = { 'User-Agent': UA, Accept: 'application/vnd.github+json' };
if (token) headers.Authorization = 'Bearer ' + token;

async function blob(repo, sha) {
  const r = await fetch(`https://api.github.com/repos/${repo}/git/blobs/${sha}`, { headers });
  if (!r.ok) throw new Error(r.status + ' ' + repo);
  const j = await r.json();
  return Buffer.from(j.content, 'base64');
}

// 需要 sha：重新拉一次 tree 取 sha
const treeCache = {};
async function tree(repo, branch) {
  if (treeCache[repo]) return treeCache[repo];
  const r = await fetch(`https://api.github.com/repos/${repo}/git/trees/${branch}?recursive=1`, { headers });
  const j = await r.json();
  const map = {};
  for (const t of j.tree) map[t.path] = t.sha;
  treeCache[repo] = map;
  return map;
}

let ok = 0;
const meta = [];
for (const c of list) {
  const dst = path.join(outDir, c.base + '.riv');
  if (fs.existsSync(dst)) {
    ok++;
    meta.push({ slug: c.base, repo: c.repo, path: c.path, size: fs.statSync(dst).size });
    continue;
  }
  try {
    const map = await tree(c.repo, c.branch);
    const sha = map[c.path];
    if (!sha) throw new Error('no sha');
    const buf = await blob(c.repo, sha);
    fs.writeFileSync(dst, buf);
    ok++;
    meta.push({ slug: c.base, repo: c.repo, path: c.path, size: buf.length });
  } catch (e) {
    console.log('fail', c.repo, c.path, e.message);
  }
}
fs.writeFileSync(path.join(root, 'src13/meta.json'), JSON.stringify(meta, null, 1), 'utf8');
console.log('downloaded', ok, 'of', list.length);
