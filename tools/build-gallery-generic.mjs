import fs from 'node:fs';
import path from 'node:path';

// 通用画廊生成器：读取 <id>/build/gallery.json（由各站的预处理脚本生成）
const LIB = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI component library';
const SITES = JSON.parse(fs.readFileSync('C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/tools/sites.json', 'utf8'));

const id = process.argv[2];
const site = SITES.find((s) => s.id === id);
if (!site) throw new Error('unknown id ' + id);

const root = path.join(LIB, id);
const galleryPath = path.join(root, 'build', 'gallery.json');
const src = fs.existsSync(galleryPath)
  ? JSON.parse(fs.readFileSync(galleryPath, 'utf8'))
  : JSON.parse(fs.readFileSync(path.join(root, 'site', 'data.js'), 'utf8').replace(/^window\.GALLERY=/, '').replace(/;\s*$/, ''));
const items = src.items;
const note = src.note || '';
const catOrder = src.cats || [...new Set(items.map((i) => i.cat))].map((k) => ({ key: k, cn: k }));

const catKeys = catOrder.map((c) => c.key);
const payload = {
  id,
  title: site.title,
  url: site.url,
  count: items.length,
  cats: catOrder,
  items
};

const json = JSON.stringify(payload)
  .replace(/</g, '\\u003c')
  .replace(/\u2028/g, '\\u2028')
  .replace(/\u2029/g, '\\u2029');
fs.mkdirSync(path.join(root, 'site'), { recursive: true });
fs.writeFileSync(path.join(root, 'site', 'data.js'), `window.GALLERY=${json};\n`, 'utf8');

const STAMP = Date.now().toString(36);
const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${id} · ${site.title} — 组件画廊</title>
<meta name="description" content="${site.desc.replace(/"/g, '&quot;')}">
<link rel="stylesheet" href="../assets/gallery.css?v=6">
<style>
  .tile .stage iframe { width: 250%; height: 250%; transform: scale(.4); transform-origin: top left; }
</style>
</head>
<body>
<header class="bar">
  <a class="brand" href="../"><i></i>UI Design Archive</a>
  <div class="crumb"><span>${id}</span><b>${site.title}</b><em>${items.length} examples</em></div>
  <a class="out" href="${site.url}" target="_blank" rel="noopener">官方站 →</a>
</header>

<div class="shell">
  <aside class="side">
    <label class="search"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg><input id="q" type="search" placeholder="搜组件 / 示例" autocomplete="off"></label>
    <nav class="cats" id="cats"></nav>
    <p class="note">${note}</p>
  </aside>

  <main class="board">
    <div class="grid" id="grid"></div>
    <p class="empty" id="empty" hidden>没有匹配的示例</p>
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
    <div class="vars" id="mVars" hidden></div>
    <div class="sheet-body">
      <div class="stage"><iframe id="mFrame" sandbox="allow-scripts allow-same-origin" scrolling="no" title="组件预览"></iframe></div>
      <div class="code"><pre><code id="mCode"></code></pre></div>
    </div>
  </div>
</div>

<script src="./data.js?v=${STAMP}"></script>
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
  const LIVE_MAX = 6;

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const counts = G.items.reduce((m, it) => ((m[it.cat] = (m[it.cat] || 0) + 1), m), {});
  const catButtons = [{ key: 'all', cn: '全部', n: G.items.length }].concat(
    G.cats.filter((c) => counts[c.key]).map((c) => ({ key: c.key, cn: c.cn, n: counts[c.key] }))
  );
  catsEl.innerHTML = catButtons
    .map((c) => '<button type="button" data-cat="' + c.key + '" aria-pressed="' + (c.key === 'all') + '">' + esc(c.cn) + '<b>' + c.n + '</b></button>')
    .join('');

  function demoUrl(k, url, bust) {
    const u = url ? new URL(url, location.href) : new URL('./playground.html?c=' + encodeURIComponent(k), location.href);
    if (!url && bust) u.searchParams.set('t', String(Date.now()));
    if (url && bust) u.searchParams.set('t', String(Date.now()));
    return u.href;
  }

  function makeFrame(stage, it) {
    if (!it || stage.querySelector('iframe')) return;
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    f.setAttribute('scrolling', 'no');
    f.setAttribute('title', it.name);
    f.src = demoUrl(it.key, it.url, false);
    stage.appendChild(f);
  }

  function syncLive() {
    const vh = window.innerHeight || 800;
    const stages = grid.querySelectorAll('.stage');
    stages.forEach((st) => {
      const r = st.getBoundingClientRect();
      st.__vis = r.bottom > -160 && r.top < vh + 160;
      if (!st.__vis && !st.__hover) {
        const f = st.querySelector('iframe');
        if (f) f.remove();
      }
    });
    let mounted = grid.querySelectorAll('.stage iframe').length;
    for (const st of stages) {
      if (mounted >= LIVE_MAX) break;
      const r = st.getBoundingClientRect();
      if (r.bottom > -160 && r.top < vh + 160 && !st.querySelector('iframe')) {
        makeFrame(st, st.__item);
        mounted += 1;
      }
    }
  }

  window.addEventListener('scroll', () => requestAnimationFrame(syncLive), { passive: true });
  window.addEventListener('resize', syncLive);

  function render(list) {
    grid.innerHTML = list
      .map((it, i) => {
        const idx = G.items.indexOf(it);
        return (
          '<article class="tile" data-idx="' + idx + '" style="--i:' + Math.min(i, 24) + '">' +
          '<div class="stage"><span class="ph">' + esc(it.compCn) + '</span></div>' +
          '<div class="cap"><b>' + esc(it.compCn) + (it.variants && it.variants.length > 1 ? '<i>' + it.variants.length + ' 变体</i>' : '') + '</b><span>' + esc(it.descCn || it.desc || it.name) + '</span></div>' +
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
        timer = setTimeout(() => makeFrame(stage, it), 120);
      });
      tile.addEventListener('mouseleave', () => {
        clearTimeout(timer);
        stage.__hover = false;
        if (!stage.__vis) {
          const f = stage.querySelector('iframe');
          if (f) f.remove();
        }
      });
      tile.addEventListener('click', () => open(idx, tile));
    });
    empty.hidden = list.length > 0;
    syncLive();
  }

  function filter() {
    const term = q.value.trim().toLowerCase();
    render(
      G.items.filter(
        (it) =>
          (curCat === 'all' || it.cat === curCat) &&
          (!term || it.key.toLowerCase().includes(term) || it.compCn.toLowerCase().includes(term) || it.comp.includes(term))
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
    mName.textContent = it.compCn + ' · ' + it.name;
    mMeta.textContent = it.catCn + ' · ' + (it.descCn || it.desc || it.key);
    const vars = it.variants || [{ k: it.key, label: '默认', src: it.src, url: it.url }];
    mFrame.src = demoUrl(vars[0].k, vars[0].url, false);
    mCode.textContent = vars[0].src + (it.compSrc ? '\\n\\n/* ------ 组件源码 ------ */\\n\\n' + it.compSrc : '');
    mOpen.href = demoUrl(vars[0].k, vars[0].url, false);
    const mVars = document.getElementById('mVars');
    if (vars.length > 1) {
      mVars.hidden = false;
      mVars.innerHTML = vars
        .map((v, i) => '<button type="button" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(v.label) + '</button>')
        .join('');
      mVars.querySelectorAll('button').forEach((b) => {
        b.addEventListener('click', () => {
          const v = vars[Number(b.dataset.i)];
          mVars.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          mFrame.src = demoUrl(v.k, v.url, true);
          mCode.textContent = v.src + (it.compSrc ? '\\n\\n/* ------ 组件源码 ------ */\\n\\n' + it.compSrc : '');
          mOpen.href = demoUrl(v.k, v.url, false);
          curItem = { ...it, src: v.src };
        });
      });
    } else {
      mVars.hidden = true;
      mVars.innerHTML = '';
    }
    veil.hidden = false;
    requestAnimationFrame(() => veil.classList.add('on'));
    document.body.style.overflow = 'hidden';
    document.getElementById('mClose').focus();
  }

  function close() {
    veil.classList.remove('on');
    setTimeout(() => {
      veil.hidden = true;
      mFrame.src = 'about:blank';
    }, 180);
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  mCopy.addEventListener('click', async () => {
    if (!curItem) return;
    const text = curItem.src + (curItem.compSrc ? '\\n\\n/* ------ 组件源码 ------ */\\n\\n' + curItem.compSrc : '');
    try {
      await navigator.clipboard.writeText(text);
      mCopy.textContent = '已复制';
      setTimeout(() => (mCopy.textContent = '复制源码'), 1400);
    } catch (e) {
      mCopy.textContent = '复制失败';
    }
  });

  document.getElementById('mClose').addEventListener('click', close);
  veil.addEventListener('click', (e) => {
    if (e.target === veil) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !veil.hidden) close();
  });

  filter();
</script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, 'site', 'index.html'), html, 'utf8');
console.log(`${id} gallery: ${items.length} demos across ${catKeys.length} groups`);
