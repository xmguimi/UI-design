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
  --bg:#070C1A;--ink:#E9F2FF;--mute:rgba(200,225,255,.55);
  --accent:#35E6FF;--accent2:#FF4FD8;--deep:#081022;
  --line:color-mix(in srgb,var(--accent) 26%,transparent);
  --card:color-mix(in srgb,var(--accent) 14%,rgba(10,20,44,.76));
  --glow:color-mix(in srgb,var(--accent) 45%,transparent);
}
html[data-style="neon"] #stage{
  background:
    radial-gradient(1100px 700px at 82% 6%,color-mix(in srgb,var(--accent) 26%,transparent),transparent 62%),
    radial-gradient(900px 760px at 8% 96%,color-mix(in srgb,var(--accent2) 18%,transparent),transparent 62%),
    radial-gradient(700px 520px at 50% 50%,color-mix(in srgb,var(--accent) 12%,transparent),transparent 70%),
    linear-gradient(180deg,#070C1B 0%,#05070F 60%,#04060C 100%);
}
html[data-style="neon"] .grain{opacity:.85;mix-blend-mode:normal;
  background-image:
    linear-gradient(color-mix(in srgb,var(--accent) 8%,transparent) 1px,transparent 1px),
    linear-gradient(90deg,color-mix(in srgb,var(--accent) 8%,transparent) 1px,transparent 1px),
    radial-gradient(circle at 50% 50%,transparent 55%,rgba(0,0,0,.45) 100%);
  background-size:80px 80px,80px 80px,100% 100%}
html[data-style="neon"] .card{
  background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 20%,rgba(10,20,44,.86)),rgba(8,16,34,.88));
  border:1px solid color-mix(in srgb,var(--accent) 30%,transparent);
  box-shadow:0 0 0 1px color-mix(in srgb,var(--accent) 10%,transparent),0 30px 90px -50px var(--glow),inset 0 1px 0 rgba(190,240,255,.16);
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

const PALETTES = [
  { k: 'neon', n: '霓虹青 · 品红', a: '#35E6FF', b: '#FF4FD8' },
  { k: 'shamo', n: '沙漠蓝 · 蔷薇粉', a: '#4C7C9B', b: '#F2A8C0' },
  { k: 'kongque', n: '孔雀蓝 · 浅驼', a: '#12708F', b: '#D9C3A5' },
  { k: 'xigua', n: '西瓜红 · 浅果绿', a: '#F1554C', b: '#A8D96B' },
  { k: 'songmo', n: '松墨绿 · 古铜金', a: '#3C5B49', b: '#B08A4A' },
  { k: 'yulin', n: '雨林蓝 · 樱花粉', a: '#1F6E8E', b: '#F7C6D6' },
  { k: 'zhusha', n: '朱砂红 · 天青蓝', a: '#C8102E', b: '#7EC8E3' },
  { k: 'zhenzhu', n: '真朱 · 薄花', a: '#E2452F', b: '#F3D3DE' },
  { k: 'ganlan', n: '橄榄绿 · 燕麦黄', a: '#6B7A3A', b: '#E6D3A3' },
  { k: 'dingxiang', n: '丁香紫 · 烟灰蓝', a: '#B9A6D9', b: '#7E8B9B' },
  { k: 'qinglan', n: '晴岚蓝 · 樱花粉', a: '#4A90C2', b: '#F7C6D6' },
  { k: 'niuyouguo', n: '牛油果绿 · 浅灰', a: '#9CBF3B', b: '#D9D9D9' },
  { k: 'jucheng', n: '橘橙 · 深灰绿', a: '#F07A1A', b: '#4A5A50' },
  { k: 'hermes', n: '爱马仕橙 · 深灰', a: '#F37021', b: '#6B6B6B' },
  { k: 'mizhi', n: '蜜汁黄 · 豆苗绿', a: '#F2C230', b: '#7FB069' },
  { k: 'tuoyan', n: '酡颜粉 · 碳素黑', a: '#E88C9A', b: '#2A2A2A' },
];

function hexHue(hex){
  const r=parseInt(hex.slice(1,3),16)/255, g=parseInt(hex.slice(3,5),16)/255, b=parseInt(hex.slice(5,7),16)/255;
  const mx=Math.max(r,g,b), mn=Math.min(r,g,b), d=mx-mn; let h=0;
  if(d){ if(mx===r) h=((g-b)/d)%6; else if(mx===g) h=(b-r)/d+2; else h=(r-g)/d+4; h*=60; if(h<0)h+=360; }
  return h;
}
const BASE_HUE = hexHue('#35E6FF');
const PALETTE_CSS = PALETTES.map(p => {
  let dh = Math.round(hexHue(p.a) - BASE_HUE);
  if (dh > 180) dh -= 360; if (dh < -180) dh += 360;
  return `html[data-pal="${p.k}"]{--accent:${p.a};--accent2:${p.b};--pal-hue:${dh}deg}`;
}).join('\n') + `

.pal{position:absolute;right:34px;bottom:18px;z-index:96;display:flex;flex-direction:column;align-items:flex-end;gap:10px}
.pal-toggle{font:inherit;font-size:15px;letter-spacing:.08em;padding:8px 16px;border-radius:999px;cursor:pointer;
  color:var(--ink);background:rgba(8,14,30,.72);border:1px solid var(--line);backdrop-filter:blur(8px);transition:.25s}
.pal-toggle:hover{border-color:var(--accent);box-shadow:0 0 24px var(--glow)}
.pal-toggle i{display:inline-block;width:10px;height:10px;border-radius:50%;margin:0 3px;vertical-align:middle;background:var(--accent)}
.pal-toggle i+i{background:var(--accent2)}
.pal-panel{display:none;grid-template-columns:repeat(2,auto);gap:6px;padding:12px;border-radius:18px;
  background:rgba(6,11,24,.94);border:1px solid var(--line);backdrop-filter:blur(14px);
  box-shadow:0 30px 80px -30px rgba(0,0,0,.9);max-height:560px;overflow:auto}
.pal.open .pal-panel{display:grid}
.pal-item{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:10px;cursor:pointer;
  font:inherit;font-size:14px;color:var(--mute);background:transparent;border:1px solid transparent;transition:.2s;white-space:nowrap}
.pal-item:hover{color:var(--ink);border-color:var(--line);background:rgba(255,255,255,.04)}
.pal-item.on{color:var(--ink);border-color:var(--line);background:rgba(255,255,255,.08)}
.pal-item s{text-decoration:none;display:inline-flex;gap:3px}
.pal-item s b{width:12px;height:12px;border-radius:50%;display:block}
`;

const CHROME = (ep, name) => `
  <div class="hud"><span class="hud-logo">OPEN MOTION</span><i>·</i><span>HTML EDITION</span><b>96</b><span class="hud-r">BEAT SYNC · 30 FPS</span></div>
  <div class="chrome"><b>${ep}</b><span>${name}</span></div>
  <div class="pal" id="pal">
    <button class="pal-toggle" id="palToggle" title="切换配色"><i></i><i></i><span id="palName">霓虹青 · 品红</span></button>
    <div class="pal-panel">${PALETTES.map((p, i) => `<button class="pal-item${i === 0 ? ' on' : ''}" data-p="${p.k}"><s><b style="background:${p.a}"></b><b style="background:${p.b}"></b></s>${p.n}</button>`).join('')}</div>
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
const pal=document.getElementById('pal'), palToggle=document.getElementById('palToggle'), palName=document.getElementById('palName');
const palItems=[...document.querySelectorAll('.pal-item')];
function setPal(k,save){
  const btn=palItems.find(x=>x.dataset.p===k)||palItems[0];
  document.documentElement.dataset.pal=btn.dataset.p;
  palItems.forEach(x=>x.classList.toggle('on',x===btn));
  if(palName) palName.textContent=btn.textContent.trim();
  if(save){try{localStorage.setItem('om28pal',btn.dataset.p)}catch(e){}}
}
try{const saved=localStorage.getItem('om28pal'); if(saved) setPal(saved,false);}catch(e){}
if(q.has('pal')) setPal(q.get('pal'),false);
if(palToggle) palToggle.addEventListener('click',e=>{e.stopPropagation();pal.classList.toggle('open');});
palItems.forEach(x=>x.addEventListener('click',()=>{setPal(x.dataset.p,true);pal.classList.remove('open');}));
document.addEventListener('click',e=>{if(pal&&!pal.contains(e.target))pal.classList.remove('open');});
})();
`;

const page = (it) => `<!DOCTYPE html>
<html lang="zh-CN" data-style="neon" data-pal="neon">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${it.cn} · OpenMotion 动效卡 HTML 复刻</title>
<style>${BASE_CSS}
${PALETTE_CSS}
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





