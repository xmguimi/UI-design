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
  --bg:#060A16;--ink:#E9F2FF;--mute:rgba(200,225,255,.55);--line:rgba(90,200,255,.22);
  --accent:#35E6FF;--accent2:#FF4FD8;--card:rgba(24,52,102,.42);--glow:rgba(53,190,255,.42);--deep:#081022;
}
html[data-style="neon"] #stage{
  background:
    radial-gradient(1100px 700px at 82% 6%,rgba(50,120,255,.26),transparent 62%),
    radial-gradient(900px 760px at 8% 96%,rgba(255,64,205,.16),transparent 62%),
    radial-gradient(700px 520px at 50% 50%,rgba(30,90,180,.12),transparent 70%),
    linear-gradient(180deg,#070C1B 0%,#05070F 60%,#04060C 100%);
}
html[data-style="neon"] .grain{opacity:.85;mix-blend-mode:normal;
  background-image:
    linear-gradient(rgba(120,200,255,.045) 1px,transparent 1px),
    linear-gradient(90deg,rgba(120,200,255,.045) 1px,transparent 1px),
    radial-gradient(circle at 50% 50%,transparent 55%,rgba(0,0,0,.45) 100%);
  background-size:80px 80px,80px 80px,100% 100%}
html[data-style="neon"] .card{
  background:linear-gradient(180deg,rgba(44,92,168,.34),rgba(10,20,44,.6));
  border:1px solid rgba(90,205,255,.26);
  box-shadow:0 0 0 1px rgba(60,220,255,.05),0 30px 90px -50px rgba(40,150,255,.65),inset 0 1px 0 rgba(190,240,255,.16);
  backdrop-filter:blur(6px)}
html[data-style="neon"] .kicker{color:var(--accent);text-shadow:0 0 22px rgba(53,230,255,.55)}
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
.hud{position:absolute;left:40px;right:40px;top:26px;z-index:90;display:flex;align-items:center;gap:10px;
  font-size:15px;letter-spacing:.2em;color:var(--mute);text-transform:uppercase}
.hud em,.hud i{font-style:normal;opacity:.5}
.hud b{font-size:15px;letter-spacing:.14em;color:var(--accent);border:1px solid var(--line);
  border-radius:999px;padding:3px 10px;margin-left:6px}
.hud-r{margin-left:auto;letter-spacing:.18em}
.hud-logo{color:var(--ink);font-weight:700;letter-spacing:.34em}
.kicker{font-size:22px;letter-spacing:.22em;text-transform:uppercase;color:var(--accent);font-weight:700}
.h1{font-size:96px;line-height:1.12;font-weight:800;letter-spacing:-.02em}
.mute{color:var(--mute)}
.grain{position:absolute;inset:0;pointer-events:none;opacity:.5;mix-blend-mode:overlay;
  background-image:radial-gradient(circle at 20% 30%,rgba(255,255,255,.05),transparent 45%),
                   radial-gradient(circle at 80% 70%,rgba(255,255,255,.04),transparent 45%)}
`;

const CHROME = (ep, name) => `
  <div class="hud"><span class="hud-logo">OPEN MOTION</span><i>·</i><span>HTML EDITION</span><b>96</b><span class="hud-r">BEAT SYNC · 30 FPS</span></div>
  <div class="chrome"><b>${ep}</b><span>${name}</span></div>
  <div class="styles">
    <button data-s="neon" class="on">霓虹</button>
    <button data-s="orange">深橙</button>
    <button data-s="baolan">宝蓝</button>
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
<html lang="zh-CN" data-style="neon">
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
