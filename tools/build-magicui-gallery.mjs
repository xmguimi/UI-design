import fs from 'node:fs';
import path from 'node:path';

const LIB = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI component library';
const SITES = JSON.parse(
  fs.readFileSync('C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/tools/sites.json', 'utf8')
);

const id = process.argv[2] || '11';
const site = SITES.find((s) => s.id === id);
if (!site) throw new Error('unknown id ' + id);

const GROUPS = [
  {
    key: 'text',
    cn: '文字与数字',
    re: /(text|typing|word|letter|number|ticker|shiny|aurora|sparkles|hyper|dia-|kinetic|line-shadow|gradient-text|velocity|rotate)/i
  },
  {
    key: 'bg',
    cn: '背景与图案',
    re: /(background|pattern|grid|dots|meteor|particle|noise|hexagon|light-rays|stars|warp|stripe|ripple|beam|grain|glow|retro|backlight|orbiting)/i
  },
  {
    key: 'card',
    cn: '卡片与容器',
    re: /(card|bento|marquee|safari|iphone|android|terminal|code|window|file-tree|tweet|testimonial|wall|table|list|timeline|accordion|tabs|dialog|sheet|drawer|tooltip|popover)/i
  },
  {
    key: 'action',
    cn: '交互反馈',
    re: /(button|magnetic|cursor|hover|toggle|tilt|lens|shine|pointer|dock|menu|switch|slider|input|confetti|copy|scroll-progress)/i
  },
  {
    key: 'media',
    cn: '图标与媒体',
    re: /(icon|avatar|image|video|svg|comparison|cobe|globe|lens|zoom|carousel|gallery)/i
  },
  { key: 'load', cn: '加载与进度', re: /(loader|spinner|progress|pulse|shimmer|skeleton)/i }
];

const groupOf = (comp) => {
  for (const g of GROUPS) if (g.re.test(comp)) return { key: g.key, cn: g.cn };
  return { key: 'other', cn: '其他' };
};

const titleize = (s) =>
  s
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

const root = path.join(LIB, id);
const demos = JSON.parse(fs.readFileSync(path.join(root, 'build', 'demos.json'), 'utf8'));
const skip = fs.existsSync(path.join(root, 'build', 'skip.json'))
  ? JSON.parse(fs.readFileSync(path.join(root, 'build', 'skip.json'), 'utf8'))
  : [];

const items = [];
const skipKeys = new Set(skip.map((s) => String(s).replace(/\.tsx$/, '')));
for (const d of demos) {
  if (skipKeys.has(d.key)) continue;
  const f = d.key + '.tsx';
  const demoPath = path.join(root, 'registry', 'example', f);
  if (!fs.existsSync(demoPath)) continue;
  const src = fs.readFileSync(demoPath, 'utf8');
  const compPath = path.join(root, 'registry', 'magicui', d.cat + '.tsx');
  const compSrc = fs.existsSync(compPath) ? fs.readFileSync(compPath, 'utf8') : '';
  const short = d.key.replace(d.cat + '-', '').replace(/^demo-?/, '').replace(/-/g, ' ');
  const g = groupOf(d.cat);
  items.push({
    cat: g.key,
    catCn: g.cn,
    comp: d.cat,
    compCn: titleize(d.cat),
    file: f,
    name: short || 'demo',
    key: d.key,
    author: 'magicui',
    src,
    compSrc
  });
}

const catKeys = [...new Set(items.map((i) => i.cat))];
const payload = {
  id,
  title: site.title,
  url: site.url,
  count: items.length,
  cats: catKeys.map((k) => ({ key: k, cn: (GROUPS.find((g) => g.key === k) || { cn: '其他' }).cn })),
  items
};

const json = JSON.stringify(payload)
  .replace(/</g, '\\u003c')
  .replace(/\u2028/g, '\\u2028')
  .replace(/\u2029/g, '\\u2029');
fs.mkdirSync(path.join(root, 'site'), { recursive: true });
fs.writeFileSync(path.join(root, 'site', 'data.js'), `window.GALLERY=${json};\n`, 'utf8');

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${id} · ${site.title} — 组件画廊</title>
<meta name="description" content="${site.desc.replace(/"/g, '&quot;')}">
<link rel="stylesheet" href="../assets/gallery.css?v=5">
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
    <p class="note">每个格子运行的都是官网 registry 里原样拷贝的 React 源码，由 esbuild + Tailwind 现场编译，点开可看示例与组件源码。</p>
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
  const LIVE_MAX = 6;

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const counts = G.items.reduce((m, it) => ((m[it.cat] = (m[it.cat] || 0) + 1), m), {});
  const catButtons = [{ key: 'all', cn: '全部', n: G.items.length }].concat(
    G.cats.filter((c) => counts[c.key]).map((c) => ({ key: c.key, cn: c.cn, n: counts[c.key] }))
  );
  catsEl.innerHTML = catButtons
    .map((c) => '<button type="button" data-cat="' + c.key + '" aria-pressed="' + (c.key === 'all') + '">' + esc(c.cn) + '<b>' + c.n + '</b></button>')
    .join('');

  function makeFrame(stage, it) {
    if (!it || stage.querySelector('iframe')) return;
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    f.setAttribute('scrolling', 'no');
    f.setAttribute('title', it.name);
    f.src = new URL('playground.html?c=' + encodeURIComponent(it.key), location.href).href;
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
          '<div class="cap"><b>' + esc(it.compCn) + '</b><span>' + esc(it.name) + '</span></div>' +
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
    mMeta.textContent = it.catCn + ' · ' + it.key;
    mFrame.src = './playground.html?c=' + encodeURIComponent(it.key);
    mCode.textContent = '// ' + it.key + '.tsx\\n' + it.src + (it.compSrc ? '\\n\\n// registry/magicui/' + it.comp + '.tsx\\n' + it.compSrc : '');
    mOpen.href = './playground.html?c=' + encodeURIComponent(it.key);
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
    const text =
      '// ' + curItem.key + '.tsx\\n' + curItem.src + (curItem.compSrc ? '\\n\\n// registry/magicui/' + curItem.comp + '.tsx\\n' + curItem.compSrc : '');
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
console.log(`${id} react gallery: ${items.length} demos across ${catKeys.length} groups, skipped ${skip.length}`);
