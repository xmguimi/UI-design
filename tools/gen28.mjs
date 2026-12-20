// 28 · OpenMotion 96 动效卡 —— HTML 复刻（原创重写，非官方素材）
// 生成 components/*.html + build/gallery.json
import fs from 'node:fs';
import path from 'node:path';
import scenes from './gen28-scenes/index.mjs';

const LIB = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI component library';
const ROOT = path.join(LIB, '28');

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#101116;--ink:#F4F6FA;--mute:rgba(244,246,250,.55);--line:rgba(244,246,250,.16);
  --accent:#F5A623;--accent2:#FFD79A;--card:rgba(255,255,255,.05);--glow:rgba(245,166,35,.38);
  --deep:#0A0B0F;
}
html[data-style="baolan"]{
  --bg:#F2F5FC;--ink:#0C1C3D;--mute:rgba(12,28,61,.55);--line:rgba(27,75,224,.18);
  --accent:#1B4BE0;--accent2:#F5A623;--card:#FFFFFF;--glow:rgba(27,75,224,.20);--deep:#E4EAF8;
}
html[data-style="neon"]{
  --bg:#07031A;--ink:#EDF3FF;--mute:rgba(237,243,255,.5);--line:rgba(120,180,255,.22);
  --accent:#3BE0FF;--accent2:#FF45DB;--card:rgba(120,80,255,.10);--glow:rgba(59,224,255,.32);--deep:#0A0420;
}
html,body{height:100%;background:#05060a}
body{overflow:hidden;margin:0;
  font-family:"HarmonyOS Sans SC","PingFang SC","Microsoft YaHei","Segoe UI",sans-serif;
  -webkit-font-smoothing:antialiased}
#stage{position:fixed;left:0;top:0;width:1920px;height:1080px;overflow:hidden;background:var(--bg);color:var(--ink);
  transform-origin:top left;transition:background .45s ease,color .45s ease}
.chrome{position:absolute;left:40px;bottom:24px;z-index:90;display:flex;align-items:center;gap:12px;
  font-size:19px;letter-spacing:.06em;color:var(--mute)}
.chrome b{color:var(--accent);font-weight:700}
.styles{position:absolute;right:36px;bottom:20px;z-index:90;display:flex;gap:8px}
.styles button{font:inherit;font-size:16px;padding:7px 14px;border-radius:999px;cursor:pointer;
  color:var(--mute);background:transparent;border:1px solid var(--line);transition:.25s}
.styles button:hover{color:var(--ink);border-color:var(--accent)}
.styles button.on{color:#fff;background:var(--accent);border-color:var(--accent)}
html[data-style="baolan"] .styles button.on{color:#fff}
.card{background:var(--card);border:1px solid var(--line);border-radius:28px}
.kicker{font-size:22px;letter-spacing:.22em;text-transform:uppercase;color:var(--accent);font-weight:700}
.h1{font-size:96px;line-height:1.12;font-weight:800;letter-spacing:-.02em}
.mute{color:var(--mute)}
.grain{position:absolute;inset:0;pointer-events:none;opacity:.5;mix-blend-mode:overlay;
  background-image:radial-gradient(circle at 20% 30%,rgba(255,255,255,.05),transparent 45%),
                   radial-gradient(circle at 80% 70%,rgba(255,255,255,.04),transparent 45%)}
`;

const CHROME = (ep, name) => `
  <div class="chrome"><b>${ep}</b><span>${name}</span></div>
  <div class="styles">
    <button data-s="baolan">宝蓝</button>
    <button data-s="orange" class="on">深橙</button>
    <button data-s="neon">霓虹</button>
  </div>`;

const TAIL_JS = `
(function(){
const stageEl=document.getElementById('stage');
function fit(){
  const k=Math.min(innerWidth/1920,innerHeight/1080);
  stageEl.style.transform='translate('+((innerWidth-1920*k)/2)+'px,'+((innerHeight-1080*k)/2)+'px) scale('+k+')';
}
fit();addEventListener('resize',fit);
const q=new URLSearchParams(location.search);
if(q.has('freeze')){
  const p=parseFloat(q.get('freeze'))||0.45;
  requestAnimationFrame(()=>{
    document.getAnimations().forEach(a=>{
      try{const d=a.effect.getTiming().duration;a.currentTime=(typeof d==='number'?d:8000)*p;a.pause();}catch(e){}
    });
  });
}
document.querySelectorAll('.styles button').forEach(b=>b.addEventListener('click',()=>{
  document.documentElement.dataset.style=b.dataset.s;
  document.querySelectorAll('.styles button').forEach(x=>x.classList.toggle('on',x===b));
}));
})();
`;

const page = (it) => `<!DOCTYPE html>
<html lang="zh-CN" data-style="orange">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${it.cn} · OpenMotion 动效卡 HTML 复刻</title>
<style>${BASE_CSS}
${it.css}
</style>
</head>
<body>
<div id="stage">
${CHROME(it.ep, it.name)}
${it.html}
  <div class="grain"></div>
</div>
<script>${TAIL_JS}
${it.js || ''}
</script>
</body>
</html>
`;

fs.mkdirSync(path.join(ROOT, 'components'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'build'), { recursive: true });

const items = [];
for (const it of scenes) {
  const html = page(it);
  fs.writeFileSync(path.join(ROOT, 'components', it.slug + '.html'), html, 'utf8');
  items.push({
    key: it.slug,
    name: it.name,
    compCn: it.catCn + ' · ' + it.cn,
    descCn: it.desc,
    cat: it.cat,
    catCn: it.catCn,
    url: './components/' + it.slug + '.html',
    src: html
  });
}

const cats = [...new Map(scenes.map((s) => [s.cat, s.catCn])).entries()].map(([key, cn]) => ({ key, cn }));
const payload = {
  id: '28',
  title: 'OpenMotion Cards',
  url: 'https://openvibe.cc/openmotion/',
  count: items.length,
  cats,
  note: '按 OpenMotion「96 张动效卡」的卡名与作用重写的 HTML 版本：每张卡是独立可运行的动效页面，右下角可切宝蓝／深橙／霓虹三种配色，无外部依赖。',
  items
};
fs.writeFileSync(path.join(ROOT, 'build', 'gallery.json'), JSON.stringify(payload, null, 1), 'utf8');
console.log('components:', items.length, 'cats:', cats.map((c) => c.cn).join('/'));
