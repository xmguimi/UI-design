import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI component library';
const sites = JSON.parse(fs.readFileSync(path.join(ROOT, '..', 'tools', 'sites.json'), 'utf8'));

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const coverOf = (s) => {
  const svg = path.join(ROOT, 'assets', 'thumbs', s.id + '.svg');
  if (fs.existsSync(svg)) return 'assets/thumbs/' + s.id + '.svg';
  if (s.thumb && fs.existsSync(path.join(ROOT, s.thumb))) return s.thumb;
  return '';
};
sites.forEach((s) => {
  s.thumb = coverOf(s);
});

const num = (s) => Number(s.id);
const picks = sites.filter((s) => num(s) < 3);
const refs = sites.filter((s) => num(s) >= 3);
const cats = ['全部', ...new Set(refs.map((s) => s.cat))];
const withShot = sites.filter((s) => s.thumb).length;
const pad = (n) => String(n).padStart(2, '0');

const head = (title, desc, depth) => `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="stylesheet" href="${depth}assets/style.css">
</head>`;

const header = (depth, current) => `<header class="site-header">
  <div class="wrap">
    <a class="brand" href="${depth}"><i></i>UI Design Archive</a>
    <nav class="nav">
      <a href="${depth}#library">组件库</a>
      <a href="${depth}#refs">动效参考</a>
      ${current ? `<span aria-hidden="true">·</span><span>${esc(current)}</span>` : ''}
    </nav>
  </div>
</header>`;

const footer = (note) => `<footer class="site-footer">
  <div class="wrap">
    <span>UI Design Archive · 个人收藏</span>
    <span>${esc(note)}</span>
  </div>
</footer>`;

const cardThumb = (s, depth) => {
  if (s.thumb) {
    return `<div class="thumb"><img src="${depth}${s.thumb}" alt="${esc(s.title)} 预览" loading="lazy" decoding="async"></div>`;
  }
  return `<div class="thumb placeholder"><span>${esc(s.mark)}</span></div>`;
};

const card = (s, i, depth) => `<a class="card" href="${depth}${s.id}/" style="--i:${i}" data-cat="${esc(s.cat)}">
  ${cardThumb(s, depth)}
  <div class="card-body">
    <div class="card-top"><span class="no">${esc(s.id)}</span><span>${esc(s.cat)}</span></div>
    <h3>${esc(s.title)}<span class="arrow">→</span></h3>
    <p>${esc(s.desc)}</p>
    <div class="tags">${s.tags.map((t) => `<i>${esc(t)}</i>`).join('')}</div>
  </div>
</a>`;

/* ---------------- index ---------------- */

const indexHtml = `${head(
  'UI Design Archive · 组件库与动效参考',
  '按编号收藏的 UI 组件库与动效参考站，每个条目一页介绍，附官网入口与预览。',
  ''
)}
<body>
${header('', '')}
<main>
  <section class="hero wrap">
    <span class="eyebrow">${sites.length} entries · ${cats.length - 1} categories</span>
    <h1>好的动效，<br><em>都值得留一份。</em></h1>
    <p class="lead">这里按编号收藏 UI 组件库与动效参考：既能直接复制走的实现，也有值得拆开的案例。每个条目一页介绍，附官网入口与预览图。</p>
    <div class="stats">
      <div><b>${sites.length}</b><span>条目</span></div>
      <div><b>${refs.length}</b><span>动效参考站</span></div>
      <div><b>${withShot}</b><span>收录预览图</span></div>
      <div><b>${cats.length - 1}</b><span>类别</span></div>
    </div>
  </section>

  <section class="section wrap" id="library">
    <div class="section-head">
      <h2>${pad(picks[0] ? num(picks[0]) : 1)} – ${pad(num(picks[picks.length - 1]))} · 可以直接用</h2>
      <p>完整源码已归档，打开即可运行</p>
    </div>
    <div class="grid">
      ${picks.map((s, i) => card(s, i, '')).join('\n      ')}
    </div>
    <p class="note">这两个编号不是介绍页，点开就是可交互的组件库本身。</p>
  </section>

  <section class="section wrap" id="refs">
    <div class="section-head">
      <h2>${refs.length ? pad(num(refs[0])) : '03'} – ${refs.length ? pad(num(refs[refs.length - 1])) : '26'} · 动效参考</h2>
      <p>引擎、组件库、生成工具与灵感来源</p>
    </div>
    <div class="chips" role="group" aria-label="按类别筛选">
      ${cats.map((c, i) => `<button type="button" data-cat="${c === '全部' ? 'all' : esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`).join('')}
    </div>
    <div class="grid">
      ${refs.map((s, i) => card(s, i, '')).join('\n      ')}
    </div>
    <p class="note">预览图取自各站点的分享封面，未取到的条目使用编号占位卡，点击进入对应详情页。</p>
  </section>
</main>
${footer('按编号归档 · 许可见各目录')}
<script>
  const chips = document.querySelectorAll('.chips button');
  const cards = document.querySelectorAll('#refs .card');
  chips.forEach((btn) => {
    btn.addEventListener('click', () => {
      chips.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const cat = btn.dataset.cat;
      cards.forEach((c) => c.classList.toggle('hidden', cat !== 'all' && c.dataset.cat !== cat));
    });
  });
</script>
</body>
</html>
`;

fs.writeFileSync(path.join(ROOT, 'index.html'), indexHtml, 'utf8');

/* ---------------- detail pages ---------------- */

const lastPick = picks[picks.length - 1] || null;

refs.forEach((s, i) => {
  if (s.gallery) return;
  const prev = i === 0 ? lastPick : refs[i - 1];
  const next = i === refs.length - 1 ? null : refs[i + 1];
  const depth = '../';
  const shot = s.thumb
    ? `<figure class="shot"><img src="${depth}${s.thumb}" alt="${esc(s.title)} 站点预览" decoding="async"></figure>`
    : `<figure class="shot placeholder"><span>${esc(s.mark)}</span></figure>`;

  const prevHref = prev ? `${depth}${prev.id}/` : `${depth}`;
  const nav = `<nav class="pager">
    <a class="prev" href="${prevHref}"><span>← 上一项</span><b>${prev ? `${esc(prev.id)} · ${esc(prev.title)}` : '全部条目'}</b></a>
    ${next ? `<a class="next" href="${depth}${next.id}/"><span>下一项 →</span><b>${esc(next.id)} · ${esc(next.title)}</b></a>` : `<a class="next" href="${depth}"><span>回到索引 →</span><b>全部条目</b></a>`}
  </nav>`;

  const html = `${head(
    `${s.id} · ${s.title} — UI Design Archive`,
    s.desc,
    depth
  )}
<body>
${header(depth, `${s.id} · ${s.title}`)}
<main class="detail wrap">
  <a class="back" href="${depth}">← 返回索引</a>
  <div class="detail-head">
    <div>
      <div class="detail-no">${esc(s.id)} / ${sites.length} · ${esc(s.cat)}</div>
      <h1><em>${esc(s.title)}</em></h1>
    </div>
    <a class="visit" href="${esc(s.url)}" target="_blank" rel="noopener">访问官网 →</a>
  </div>
  <p class="desc">${esc(s.desc)}</p>
  ${shot}
  <dl class="facts">
    <div><dt>官网</dt><dd><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(new URL(s.url).host)}</a></dd></div>
    <div><dt>类别</dt><dd>${esc(s.cat)}</dd></div>
    <div><dt>标签</dt><dd>${s.tags.map((t) => esc(t)).join(' · ')}</dd></div>
    <div><dt>编号</dt><dd>${esc(s.id)}</dd></div>
  </dl>
  ${nav}
</main>
${footer('内容为站点简介与跳转入口，版权归各站点所有')}
</body>
</html>
`;

  const dir = path.join(ROOT, s.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
});

console.log(`index + ${refs.length} detail pages written, ${withShot}/${sites.length} have preview images`);
