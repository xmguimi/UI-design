import fs from 'node:fs';
import path from 'node:path';

const LIB = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI component library';
const SITES = JSON.parse(fs.readFileSync('C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/tools/sites.json', 'utf8'));

const CAT_CN = {
  Buttons: '按钮',
  Cards: '卡片',
  Checkboxes: '复选框',
  Forms: '表单',
  Inputs: '输入框',
  loaders: '加载动画',
  Notifications: '消息提示',
  Patterns: '图案背景',
  'Radio-buttons': '单选框',
  'Toggle-switches': '开关',
  Tooltips: '气泡提示'
};

const id = process.argv[2] || '14';
const site = SITES.find((s) => s.id === id);
if (!site) throw new Error(`unknown id ${id}`);

const root = path.join(LIB, id);
const compRoot = path.join(root, 'components');
if (!fs.existsSync(compRoot)) throw new Error(`no components at ${compRoot}`);

const cats = fs
  .readdirSync(compRoot, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort((a, b) => (CAT_CN[a] || a).localeCompare(CAT_CN[b] || b, 'zh'));

const items = [];
for (const cat of cats) {
  const dir = path.join(compRoot, cat);
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.html')).sort();
  for (const file of files) {
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    const base = file.replace(/\.html$/, '');
    const [author, ...rest] = base.split('_');
    const name = rest.join('_') || base;
    items.push({
      cat,
      catCn: CAT_CN[cat] || cat,
      file,
      author: author || '',
      name: name.replace(/-/g, ' '),
      html: raw
    });
  }
}

const payload = { id, title: site.title, url: site.url, count: items.length, cats: cats.map((c) => ({ key: c, cn: CAT_CN[c] || c })), items };
const json = JSON.stringify(payload).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
fs.mkdirSync(path.join(root, 'site'), { recursive: true });
fs.writeFileSync(path.join(root, 'site', 'data.js'), `window.GALLERY=${json};\n`, 'utf8');

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${id} · ${site.title} — 组件画廊</title>
<meta name="description" content="${site.desc.replace(/"/g, '&quot;')}">
<link rel="stylesheet" href="../assets/gallery.css?v=3">
</head>
<body>
<header class="bar">
  <a class="brand" href="../"><i></i>UI Design Archive</a>
  <div class="crumb"><span>${id}</span><b>${site.title}</b><em>${items.length} components</em></div>
  <a class="out" href="${site.url}" target="_blank" rel="noopener">官方站 →</a>
</header>

<div class="shell">
  <aside class="side">
    <label class="search"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg><input id="q" type="search" placeholder="搜组件名 / 作者" autocomplete="off"></label>
    <nav class="cats" id="cats"></nav>
    <p class="note">卡片里直接运行的就是归档在 <code>components/</code> 里的原始代码，悬停预览、点开看全尺寸与源码。</p>
  </aside>

  <main class="board">
    <div class="grid" id="grid"></div>
    <p class="empty" id="empty" hidden>没有匹配的组件</p>
  </main>
</div>

<div class="veil" id="veil" hidden>
  <div class="sheet" role="dialog" aria-modal="true">
    <div class="sheet-head">
      <div><b id="mName"></b><span id="mMeta"></span></div>
      <div class="acts">
        <button id="mCopy" type="button">复制源码</button>
        <a id="mOpen" target="_blank" rel="noopener">新窗口打开</a>
        <button id="mClose" type="button" aria-label="关闭">✕</button>
      </div>
    </div>
    <div class="sheet-body">
      <div class="stage"><iframe id="mFrame" sandbox="allow-scripts allow-same-origin" scrolling="no" title="组件预览"></iframe></div>
      <div class="code"><pre><code id="mCode"></code></pre></div>
    </div>
  </div>
</div>

<script src="./data.js"></script>
<script>
  const G = window.GALLERY;
  const grid = document.getElementById('grid');
  const catsEl = document.getElementById('cats');
  const q = document.getElementById('q');
  const empty = document.getElementById('empty');
  const veil = document.getElementById('veil');
  const mFrame = document.getElementById('mFrame');
  const mCode = document.getElementById('mCode');
  const mName = document.getElementById('mName');
  const mMeta = document.getElementById('mMeta');
  const mCopy = document.getElementById('mCopy');
  const mOpen = document.getElementById('mOpen');
  let curCat = 'all';
  let curItem = null;
  let lastFocus = null;

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const counts = G.items.reduce((m, it) => ((m[it.cat] = (m[it.cat] || 0) + 1), m), {});
  const catButtons = [{ key: 'all', cn: '全部', n: G.items.length }].concat(
    G.cats.map((c) => ({ key: c.key, cn: c.cn, n: counts[c.key] || 0 }))
  );
  catsEl.innerHTML = catButtons
    .map((c) => '<button type="button" data-cat="' + c.key + '" aria-pressed="' + (c.key === 'all') + '">' + esc(c.cn) + '<b>' + c.n + '</b></button>')
    .join('');

  const LIVE_MAX = 12;

  function mount(stage, it) {
    if (!it || stage.querySelector('iframe')) return;
    if (grid.querySelectorAll('.stage iframe').length >= LIVE_MAX) return;
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    f.setAttribute('scrolling', 'no');
    f.setAttribute('title', it.name);
    f.srcdoc = it.html;
    stage.appendChild(f);
  }

  function unmount(stage) {
    const f = stage.querySelector('iframe');
    if (f) f.remove();
  }

  let syncPending = 0;

  function syncLive() {
    const vh = window.innerHeight || 800;
    const stages = grid.querySelectorAll('.stage');
    stages.forEach((st) => {
      const r = st.getBoundingClientRect();
      st.__vis = r.bottom > -160 && r.top < vh + 160;
      if (!st.__vis && !st.__hover) unmount(st);
    });
    let mounted = grid.querySelectorAll('.stage iframe').length;
    for (const st of stages) {
      if (mounted >= LIVE_MAX) break;
      const r = st.getBoundingClientRect();
      if (r.bottom > -160 && r.top < vh + 160 && !st.querySelector('iframe')) {
        mount(st, st.__item);
        mounted += 1;
      }
    }
  }

  function queueSync() {
    if (syncPending) return;
    syncPending = requestAnimationFrame(() => {
      syncPending = 0;
      syncLive();
    });
  }

  window.addEventListener('scroll', queueSync, { passive: true });
  window.addEventListener('resize', queueSync);

  function render(list) {
    grid.innerHTML = list
      .map((it, i) => {
        const idx = G.items.indexOf(it);
        return (
          '<article class="tile" data-idx="' + idx + '" style="--i:' + Math.min(i, 24) + '">' +
          '<div class="stage"><span class="ph">' + esc(it.catCn) + '</span></div>' +
          '<div class="cap"><b>' + esc(it.name) + '</b><span>' + esc(it.catCn) + '</span></div>' +
          '</article>'
        );
      })
      .join('');
    grid.querySelectorAll('.tile').forEach((tile) => {
      const idx = Number(tile.dataset.idx);
      const it = G.items[idx];
      const stage = tile.querySelector('.stage');
      stage.__item = it;
      let timer = 0;
      tile.addEventListener('mouseenter', () => {
        stage.__hover = true;
        timer = setTimeout(() => mount(stage, it), 120);
      });
      tile.addEventListener('mouseleave', () => {
        clearTimeout(timer);
        stage.__hover = false;
        if (!stage.__vis) unmount(stage);
      });
      tile.addEventListener('click', () => open(idx, tile));
    });
    empty.hidden = list.length > 0;
    queueSync();
  }

  function filter() {
    const term = q.value.trim().toLowerCase();
    render(
      G.items.filter(
        (it) =>
          (curCat === 'all' || it.cat === curCat) &&
          (!term || it.name.toLowerCase().includes(term) || it.author.toLowerCase().includes(term) || it.catCn.includes(term))
      )
    );
  }

  catsEl.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    curCat = b.dataset.cat;
    catsEl.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    filter();
  });
  q.addEventListener('input', filter);

  function open(idx, tile) {
    const it = G.items[idx];
    curItem = it;
    lastFocus = tile || null;
    mName.textContent = it.name;
    mMeta.textContent = it.catCn + ' · ' + it.author;
    mFrame.srcdoc = it.html;
    mCode.textContent = it.html;
    mOpen.href = './components/' + encodeURIComponent(it.cat) + '/' + encodeURIComponent(it.file);
    veil.hidden = false;
    requestAnimationFrame(() => veil.classList.add('on'));
    document.body.style.overflow = 'hidden';
    document.getElementById('mClose').focus();
  }

  function close() {
    veil.classList.remove('on');
    setTimeout(() => {
      veil.hidden = true;
      mFrame.srcdoc = '';
    }, 180);
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  document.getElementById('mClose').addEventListener('click', close);
  veil.addEventListener('click', (e) => {
    if (e.target === veil) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !veil.hidden) close();
  });
  mCopy.addEventListener('click', async () => {
    if (!curItem) return;
    try {
      await navigator.clipboard.writeText(curItem.html);
      mCopy.textContent = '已复制';
      setTimeout(() => (mCopy.textContent = '复制源码'), 1400);
    } catch {
      mCopy.textContent = '复制失败';
      setTimeout(() => (mCopy.textContent = '复制源码'), 1400);
    }
  });

  filter();
</script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, 'site', 'index.html'), html, 'utf8');
console.log(`${id} gallery: ${items.length} components across ${cats.length} categories`);
