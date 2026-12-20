// EP.04 语义与结构 · 前 12 张
export default [
  {
    slug: 'time-anchor',
    name: '时间锚定',
    cn: '时间锚定',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '讲一段过程，先把时间轴铺出来。讲到哪天，哪天就钉一个点，观众知道现在走到哪了。',
    html: `
<div class="ta-scene">
  <div class="ta-axis"></div>
  <div class="ta-play"></div>
  <div class="ta-node" style="--x:14%;--d:0"><b>03.02</b><span>开号</span></div>
  <div class="ta-node" style="--x:40%;--d:1"><b>05.18</b><span>改结构</span></div>
  <div class="ta-node" style="--x:66%;--d:2"><b>08.09</b><span>上动效</span></div>
  <div class="ta-node" style="--x:90%;--d:3"><b>12.20</b><span>稳定更新</span></div>
</div>`,
    css: `
.ta-scene{position:absolute;inset:0;padding:0 160px}
.ta-axis{position:absolute;left:160px;right:160px;top:54%;height:2px;background:var(--line)}
.ta-play{position:absolute;left:160px;top:calc(54% - 60px);width:2px;height:120px;background:var(--accent);
  box-shadow:0 0 24px var(--glow);animation:taPlay 10s linear infinite}
.ta-node{position:absolute;left:var(--x);top:54%;width:8px;margin-left:-4px}
.ta-node:before{content:"";display:block;width:22px;height:22px;border-radius:50%;background:var(--accent);
  transform:translate(-50%,-50%);box-shadow:0 0 0 10px var(--glow)}
.ta-node b{position:absolute;left:0;transform:translate(-50%,-120px);font-size:40px;font-weight:900;color:var(--accent)}
.ta-node span{position:absolute;left:0;transform:translate(-50%,56px);font-size:28px;color:var(--ink);white-space:nowrap;letter-spacing:.06em}
.ta-node{opacity:0;animation:taIn 10s ease infinite;animation-delay:calc(var(--d) * .8s)}
@keyframes taIn{0%{opacity:0;transform:translateY(14px)}8%,86%{opacity:1;transform:none}100%{opacity:0}}
@keyframes taPlay{from{left:160px}to{left:calc(100% - 160px)}}
`
  },
  {
    slug: 'beat-gap',
    name: '空拍间隔',
    cn: '空拍间隔',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '节奏不是塞满。中间留一格不放东西，下一个画面再砸下来，反而更有力。',
    html: `
<div class="bg-scene">
  <div class="bg-head"><span class="kicker">RHYTHM</span><h3>空一拍，才有力</h3></div>
  <div class="bg-bars">
    <i class="on" style="--d:0"></i><i class="on" style="--d:1"></i>
    <i class="gap" style="--d:2"></i>
    <i class="on" style="--d:3"></i><i class="on" style="--d:4"></i>
    <i class="gap" style="--d:5"></i>
    <i class="on" style="--d:6"></i>
  </div>
  <div class="bg-note">留白 = 让观众喘一口</div>
</div>`,
    css: `
.bg-scene{position:absolute;inset:0;padding:110px 160px}
.bg-head h3{font-size:56px;font-weight:800;margin-top:14px}
.bg-bars{position:absolute;left:160px;bottom:280px;display:flex;align-items:flex-end;gap:34px}
.bg-bars i{width:110px;height:300px;border-radius:16px;background:var(--accent);opacity:.92;
  animation:bgBeat 9s cubic-bezier(.2,.9,.2,1) infinite;animation-delay:calc(var(--d) * .22s)}
.bg-bars .gap{height:120px;background:transparent;border:2px dashed var(--line);opacity:1;
  animation:bgGap 9s ease infinite;animation-delay:calc(var(--d) * .22s)}
.bg-note{position:absolute;left:160px;bottom:150px;font-size:26px;color:var(--mute);letter-spacing:.12em}
@keyframes bgBeat{0%{transform:scaleY(.2);opacity:0}10%{transform:scaleY(1);opacity:.92}80%,100%{opacity:.92}}
@keyframes bgGap{0%,40%{border-color:var(--line)}52%,72%{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 10%,transparent)}100%{border-color:var(--line)}}
`
  },
  {
    slug: 'accumulate',
    name: '持续累格',
    cn: '持续累格',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '一天一条不明显。让格子一格一格亮起来，攒到满屏，量变才看得见。',
    html: `
<div class="ac-scene">
  <div class="ac-grid" id="acGrid"></div>
  <div class="ac-side"><b class="ac-val">0</b><span>条</span><p>一天一条，攒出来的</p></div>
</div>`,
    css: `
.ac-scene{position:absolute;inset:0;display:flex;align-items:center;gap:110px;padding:0 160px}
.ac-grid{flex:none;display:grid;grid-template-columns:repeat(12,86px);gap:12px}
.ac-grid i{width:86px;height:86px;border-radius:12px;background:color-mix(in srgb,var(--ink) 7%,transparent);
  border:1px solid var(--line);opacity:0;animation:acFill .5s ease forwards}
.ac-side{flex:1}
.ac-side b{font-size:180px;font-weight:900;color:var(--accent);line-height:1;font-variant-numeric:tabular-nums}
.ac-side span{font-size:44px;color:var(--accent);margin-left:8px}
.ac-side p{font-size:26px;color:var(--mute);margin-top:16px;letter-spacing:.08em}
@keyframes acFill{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none;background:var(--accent);border-color:var(--accent)}}
`,
    js: `
const g=document.getElementById('acGrid');
let h='';
for(let i=0;i<96;i++){ h+='<i style="animation-delay:'+((i%12+Math.floor(i/12))*0.02).toFixed(2)+'s"></i>'; }
g.innerHTML=h;
const v=document.querySelector('.ac-val');
(function t(now){ v.textContent=Math.round(96*Math.min(1,(now%9000)/7000)); requestAnimationFrame(t); })(0);
`
  },
  {
    slug: 'parallel',
    name: '同时并行',
    cn: '同时并行',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '三件事同时在做。三条跑道一起往前推，观众一眼看到哪条快、哪条还没动。',
    html: `
<div class="pl-scene">
  <div class="pl-head"><span class="kicker">PARALLEL</span><h3>同时进行的三条线</h3></div>
  <div class="pl-lane" style="--d:0"><span>文案</span><div class="pl-track"><i style="--w:88%"></i></div></div>
  <div class="pl-lane" style="--d:.6"><span>画面</span><div class="pl-track"><i style="--w:62%"></i></div></div>
  <div class="pl-lane" style="--d:1.2"><span>配音</span><div class="pl-track"><i style="--w:34%"></i></div></div>
  <div class="pl-note">进度不一样，但都在同一条时间上</div>
</div>`,
    css: `
.pl-scene{position:absolute;inset:0;padding:110px 170px}
.pl-head h3{font-size:52px;font-weight:800;margin-top:12px}
.pl-lane{position:absolute;left:170px;right:170px;display:flex;align-items:center;gap:30px}
.pl-lane:nth-child(2){top:400px}
.pl-lane:nth-child(3){top:500px}
.pl-lane:nth-child(4){top:600px}
.pl-lane span{width:110px;font-size:26px;color:var(--mute);letter-spacing:.1em}
.pl-track{flex:1;height:26px;border-radius:999px;background:color-mix(in srgb,var(--ink) 9%,transparent);overflow:hidden}
.pl-track i{display:block;height:100%;border-radius:999px;
  background:linear-gradient(90deg,var(--accent2),var(--accent));
  animation:plFill 8s cubic-bezier(.3,.9,.2,1) infinite;animation-delay:calc(var(--d) * 1s)}
.pl-note{position:absolute;left:170px;bottom:160px;font-size:24px;color:var(--mute);letter-spacing:.1em}
@keyframes plFill{0%{width:0}30%,86%{width:var(--w)}100%{width:0}}
`
  },
  {
    slug: 'common-dissect',
    name: '共性拆解',
    cn: '共性拆解',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '三件事看着不一样。把相同的那一条抽出来放到中间，观众才发现原来是同一类。',
    html: `
<div class="cd-scene">
  <div class="cd-src s1"><b>爆款 A</b><span>强开头</span></div>
  <div class="cd-src s2"><b>爆款 B</b><span>强开头</span></div>
  <div class="cd-src s3"><b>爆款 C</b><span>强开头</span></div>
  <svg class="cd-lines" viewBox="0 0 1300 620">
    <path d="M240 120 C560 120 640 280 700 300"></path>
    <path d="M240 310 C520 310 620 305 700 305"></path>
    <path d="M240 500 C560 500 640 340 700 310"></path>
  </svg>
  <div class="cd-core"><span>共性只有一条</span><b>前 3 秒给结论</b></div>
</div>`,
    css: `
.cd-scene{position:absolute;inset:0}
.cd-src{position:absolute;left:120px;width:360px;height:190px;border-radius:22px;background:var(--card);
  border:1px solid var(--line);display:flex;flex-direction:column;justify-content:center;gap:10px;padding:0 38px}
.cd-src b{font-size:36px;font-weight:800}
.cd-src span{font-size:26px;color:var(--mute)}
.s1{top:40px}.s2{top:230px}.s3{top:420px}
.cd-lines{position:absolute;left:0;top:0;width:1300px;height:620px}
.cd-lines path{fill:none;stroke:var(--accent);stroke-width:2;stroke-dasharray:900;stroke-dashoffset:900;
  animation:cdDraw 9s ease infinite}
.cd-core{position:absolute;left:760px;top:210px;width:640px;padding:52px 60px;border-radius:28px;
  background:linear-gradient(150deg,color-mix(in srgb,var(--accent) 22%,var(--deep)),var(--deep));
  border:1px solid color-mix(in srgb,var(--accent) 45%,transparent);
  animation:cdCore 9s ease infinite}
.cd-core span{font-size:22px;letter-spacing:.22em;color:var(--accent)}
.cd-core b{display:block;font-size:66px;font-weight:900;margin-top:14px;letter-spacing:-.02em}
@keyframes cdDraw{0%{stroke-dashoffset:900}22%,86%{stroke-dashoffset:0}100%{stroke-dashoffset:-900}}
@keyframes cdCore{0%,22%{opacity:0;transform:scale(.96)}34%,86%{opacity:1;transform:none}100%{opacity:0}}
`
  },
  {
    slug: 'baseline',
    name: '基准横线',
    cn: '基准横线',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '一堆数字高低不明。先画一条基准线，谁在线上谁在线下，一眼就分出来了。',
    html: `
<div class="bl-scene">
  <div class="bl-head"><span class="kicker">BASELINE</span><h3>先给一条线，才有高低</h3></div>
  <div class="bl-chart">
    <div class="bl-base"></div>
    <div class="bl-row" style="--w:360px;--up:1"><i></i><span>A 期</span><b>+38%</b></div>
    <div class="bl-row" style="--w:220px;--up:1"><i></i><span>B 期</span><b>+12%</b></div>
    <div class="bl-row" style="--w:180px;--up:0"><i></i><span>C 期</span><b>-9%</b></div>
    <div class="bl-row" style="--w:300px;--up:1"><i></i><span>D 期</span><b>+25%</b></div>
    <div class="bl-row" style="--w:140px;--up:0"><i></i><span>E 期</span><b>-16%</b></div>
  </div>
  <div class="bl-tag up">线右＝达成</div>
  <div class="bl-tag down">线左＝欠着</div>
</div>`,
    css: `
.bl-scene{position:absolute;inset:0;padding:100px 160px}
.bl-head h3{font-size:52px;font-weight:800;margin-top:12px}
.bl-chart{position:absolute;left:760px;top:300px;width:900px;height:620px}
.bl-base{position:absolute;left:0;top:-20px;bottom:0;width:2px;background:var(--accent);
  box-shadow:0 0 24px var(--glow)}
.bl-base:after{content:"基准";position:absolute;left:14px;bottom:-46px;font-size:20px;color:var(--accent);letter-spacing:.2em;white-space:nowrap}
.bl-row{position:absolute;left:0;width:100%;height:26px;display:flex;align-items:center}
.bl-row:nth-child(2){top:0}.bl-row:nth-child(3){top:110px}.bl-row:nth-child(4){top:220px}
.bl-row:nth-child(5){top:330px}.bl-row:nth-child(6){top:440px}
.bl-row i{position:absolute;height:100%;border-radius:6px;animation:blGrow 9s cubic-bezier(.3,.9,.2,1) infinite}
.bl-row[style*="--up:1"] i{left:0;width:0;background:linear-gradient(90deg,var(--accent),var(--accent2));--dir:1}
.bl-row[style*="--up:0"] i{right:0;width:0;background:color-mix(in srgb,var(--ink) 26%,transparent);--dir:-1}
.bl-row span{position:absolute;left:-86px;font-size:22px;color:var(--mute);letter-spacing:.1em}
.bl-row b{position:absolute;right:-96px;font-size:22px;font-weight:700;color:var(--mute)}
.bl-tag{position:absolute;font-size:22px;letter-spacing:.16em}
.bl-tag.up{left:900px;top:250px;color:var(--accent)}
.bl-tag.down{left:100px;top:820px;color:var(--mute)}
@keyframes blGrow{0%{width:0}24%,86%{width:var(--w)}100%{width:0}}
`
  },
  {
    slug: 'beat-align',
    name: '同拍对齐',
    cn: '同拍对齐',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '几块东西各放各的，画面就乱。让它们在同一拍上对齐，乱立刻变成秩序。',
    html: `
<div class="ba2-scene">
  <div class="ba2-guide gv"></div>
  <div class="ba2-guide gh"></div>
  <div class="ba2-box b1">标题</div>
  <div class="ba2-box b2">数据</div>
  <div class="ba2-box b3">注释</div>
  <div class="ba2-cap">同一拍，站到同一条线上</div>
</div>`,
    css: `
.ba2-scene{position:absolute;inset:0}
.ba2-guide{position:absolute;background:var(--accent);opacity:0;box-shadow:0 0 20px var(--glow);
  animation:ba2Guide 9s ease infinite}
.gv{left:420px;top:150px;width:2px;height:700px}
.gh{left:380px;top:300px;height:2px;width:1120px;animation-delay:.2s}
.ba2-box{position:absolute;padding:26px 34px;border-radius:16px;background:var(--card);border:1px solid var(--line);
  font-size:26px;color:var(--mute);letter-spacing:.12em;
  animation:ba2Snap 9s cubic-bezier(.2,.9,.2,1) infinite}
.b1{top:200px;left:170px;--dx:250px;animation-delay:0s}
.b2{top:520px;left:900px;--dx:-480px;animation-delay:.3s}
.b3{top:640px;left:260px;--dx:160px;animation-delay:.6s}
.ba2-cap{position:absolute;left:520px;bottom:150px;font-size:24px;color:var(--mute);letter-spacing:.14em}
@keyframes ba2Guide{0%,30%{opacity:0}40%,72%{opacity:.85}82%,100%{opacity:0}}
@keyframes ba2Snap{
  0%,18%{transform:none;border-color:var(--line)}
  44%,84%{transform:translate(var(--dx),0);border-color:var(--accent);color:var(--ink)}
  100%{transform:none;border-color:var(--line)}
}
`
  },
  {
    slug: 'contrast-scale',
    name: '反差缩放',
    cn: '反差缩放',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '一样大的两个东西，看不出一主一次。让一个缩小、一个放大，主次立刻分明。',
    html: `
<div class="cs2-scene">
  <div class="cs2-a"><b>次要</b><span>背景信息</span></div>
  <div class="cs2-b"><b>主要</b><span>这一页只讲这个</span></div>
  <div class="cs2-cap">大小差出来，主次就出来了</div>
</div>`,
    css: `
.cs2-scene{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:90px}
.cs2-a,.cs2-b{width:520px;height:360px;border-radius:26px;display:flex;flex-direction:column;
  justify-content:center;padding:0 56px;gap:10px}
.cs2-a{background:var(--card);border:1px solid var(--line);color:var(--mute);
  animation:cs2Shrink 9s cubic-bezier(.3,.9,.2,1) infinite}
.cs2-a b{font-size:44px;font-weight:800}
.cs2-a span{font-size:22px}
.cs2-b{background:linear-gradient(150deg,#3A2517,var(--accent));color:#14100a;
  animation:cs2Grow 9s cubic-bezier(.3,.9,.2,1) infinite;transform-origin:center}
.cs2-b b{font-size:56px;font-weight:900}
.cs2-b span{font-size:24px;opacity:.75}
.cs2-cap{position:absolute;bottom:130px;font-size:24px;color:var(--mute);letter-spacing:.16em}
@keyframes cs2Shrink{0%,100%{transform:scale(1);opacity:1}45%,85%{transform:scale(.62);opacity:.45}}
@keyframes cs2Grow{0%,100%{transform:scale(1)}45%,85%{transform:scale(1.22);box-shadow:0 60px 140px -50px var(--glow)}}
`
  },
  {
    slug: 'same-slot-switch',
    name: '同位切换',
    cn: '同位切换',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '同一个位置，换一个角色、换一句话。位置不动、只换内容，观众比较的是差异，不是方位。',
    html: `
<div class="ss3-scene">
  <div class="ss3-slot">
    <div class="ss3-face f-a"><span>第 1 版</span><b>先讲功能</b></div>
    <div class="ss3-face f-b"><span>第 2 版</span><b>先讲结果</b></div>
  </div>
  <div class="ss3-cap">位置不变，答案换了</div>
</div>`,
    css: `
.ss3-scene{position:absolute;inset:0;display:grid;place-items:center}
.ss3-slot{position:relative;width:1000px;height:520px;border-radius:30px;overflow:hidden;
  background:var(--card);border:1px solid var(--line);box-shadow:0 70px 140px -70px rgba(0,0,0,.85)}
.ss3-face{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:0 90px}
.ss3-face span{font-size:22px;letter-spacing:.26em;color:var(--mute)}
.ss3-face b{font-size:92px;font-weight:900;letter-spacing:-.03em;line-height:1.1}
.f-a{animation:ss3A 9s ease infinite}
.f-a b{color:color-mix(in srgb,var(--ink) 42%,transparent)}
.f-b{background:linear-gradient(150deg,#3A2517,var(--accent));color:#14100a;
  animation:ss3B 9s cubic-bezier(.4,0,.3,1) infinite}
.f-b span{color:rgba(20,16,10,.6)}
.ss3-cap{position:absolute;bottom:110px;font-size:24px;color:var(--mute);letter-spacing:.16em}
@keyframes ss3A{0%,12%{opacity:1;transform:none}32%,86%{opacity:0;transform:translateY(-40px)}100%{opacity:1}}
@keyframes ss3B{0%,16%{clip-path:inset(0 0 100% 0)}34%,86%{clip-path:inset(0 0 0 0)}100%{clip-path:inset(0 0 100% 0)}}
`
  },
  {
    slug: 'sort-buckets',
    name: '各归其类',
    cn: '各归其类',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '一堆素材堆在一起看不出结构。让它们一个个飞进三个筐里，分类的动作比分类的结论好懂。',
    html: `
<div class="sb-scene">
  <div class="sb-chip c1">观点</div>
  <div class="sb-chip c2">例子</div>
  <div class="sb-chip c3">数据</div>
  <div class="sb-chip c4">比喻</div>
  <div class="sb-chip c5">结论</div>
  <div class="sb-chip c6">引用</div>
  <div class="sb-bucket k1"><b>观点类</b><span>01</span></div>
  <div class="sb-bucket k2"><b>素材类</b><span>02</span></div>
  <div class="sb-bucket k3"><b>收尾类</b><span>03</span></div>
</div>`,
    css: `
.sb-scene{position:absolute;inset:0}
.sb-chip{position:absolute;padding:18px 30px;border-radius:999px;background:var(--card);border:1px solid var(--line);
  font-size:24px;color:var(--ink);animation:sbFly 9s cubic-bezier(.3,.9,.2,1) infinite}
.c1{left:400px;top:190px;--tx:-140px;--ty:620px;animation-delay:0s}
.c2{left:570px;top:270px;--tx:-300px;--ty:560px;animation-delay:.18s}
.c3{left:750px;top:180px;--tx:-80px;--ty:620px;animation-delay:.36s}
.c4{left:920px;top:270px;--tx:-250px;--ty:560px;animation-delay:.54s}
.c5{left:1110px;top:190px;--tx:0px;--ty:620px;animation-delay:.72s}
.c6{left:1270px;top:270px;--tx:-160px;--ty:560px;animation-delay:.9s}
.sb-bucket{position:absolute;bottom:170px;width:320px;height:200px;border-radius:24px;
  border:2px dashed var(--line);display:flex;flex-direction:column;justify-content:flex-start;gap:8px;padding:24px 34px}
.sb-bucket b{font-size:30px;font-weight:800}
.sb-bucket span{font-size:20px;color:var(--mute);letter-spacing:.2em}
.k1{left:170px}.k2{left:560px}.k3{left:950px}
.sb-bucket{border-color:color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 7%,transparent)}
@keyframes sbFly{
  0%,12%{transform:none;opacity:1}
  44%,80%{transform:translate(var(--tx),var(--ty)) scale(.9);opacity:.9}
  96%,100%{transform:translate(var(--tx),var(--ty)) scale(.7);opacity:0}
}
`
  },
  {
    slug: 'total-then-parts',
    name: '先总后分',
    cn: '先总后分',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '先给一个整体，再把它拆成三块。观众先知道全貌，才愿意看细节。',
    html: `
<div class="tp-scene">
  <div class="tp-whole"><span>一条口播</span></div>
  <div class="tp-parts">
    <div class="tp-part p1"><b>开头</b><span>3 秒结论</span></div>
    <div class="tp-part p2"><b>中段</b><span>三步论证</span></div>
    <div class="tp-part p3"><b>结尾</b><span>一句行动</span></div>
  </div>
  <div class="tp-cap">先看整体，再看三块</div>
</div>`,
    css: `
.tp-scene{position:absolute;inset:0;display:grid;place-items:center;gap:0}
.tp-whole{position:absolute;width:1100px;height:520px;border-radius:30px;
  background:linear-gradient(150deg,#2A3450,#5C78CC);display:grid;place-items:center;
  font-size:34px;letter-spacing:.24em;color:#C9D5F2;
  animation:tpWhole 10s cubic-bezier(.4,0,.3,1) infinite}
.tp-parts{position:absolute;display:flex;gap:40px;align-items:center;opacity:0;
  animation:tpParts 10s cubic-bezier(.3,.9,.2,1) infinite}
.tp-part{width:370px;height:420px;border-radius:26px;background:var(--card);border:1px solid var(--line);
  display:flex;flex-direction:column;justify-content:center;gap:12px;padding:0 44px;
  transform:translateY(40px);opacity:0;animation:tpPart 10s cubic-bezier(.3,.9,.2,1) infinite}
.tp-part b{font-size:48px;font-weight:900;color:var(--accent)}
.tp-part span{font-size:26px;color:var(--mute);line-height:1.5}
.p1{animation-delay:.1s}.p2{animation-delay:.25s}.p3{animation-delay:.4s}
.tp-cap{position:absolute;bottom:110px;font-size:24px;letter-spacing:.16em;color:var(--mute)}
@keyframes tpWhole{0%,10%{opacity:1;transform:none}34%,100%{opacity:0;transform:scale(.9)}}
@keyframes tpParts{0%,26%{opacity:0}34%,92%{opacity:1}100%{opacity:0}}
@keyframes tpPart{0%,28%{opacity:0;transform:translateY(50px)}40%,92%{opacity:1;transform:none}100%{opacity:0}}
`
  },
  {
    slug: 'layer-expand',
    name: '逐层展开',
    cn: '逐层展开',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '内容有层次，就别一次全摊开。一层收着一层展开，观众跟着你的手往下走。',
    html: `
<div class="le-scene">
  <div class="le-row r1"><span>01</span><div><b>一句话结论</b><p>先让人知道你要说什么</p></div></div>
  <div class="le-row r2"><span>02</span><div><b>三条理由</b><p>每一条只撑一件事</p></div></div>
  <div class="le-row r3"><span>03</span><div><b>一个例子</b><p>把抽象的东西落到地上</p></div></div>
</div>`,
    css: `
.le-scene{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:22px;padding:0 240px}
.le-row{display:flex;gap:34px;align-items:center;padding:36px 44px;border-radius:22px;
  background:var(--card);border:1px solid var(--line);overflow:hidden;
  animation:leExpand 9s cubic-bezier(.3,.9,.2,1) infinite;height:96px}
.le-row span{font-size:38px;font-weight:900;color:var(--accent);line-height:1}
.le-row b{font-size:36px;font-weight:800;display:block;margin-bottom:8px}
.le-row p{font-size:23px;color:var(--mute)}
.r1{animation-delay:0s}.r2{animation-delay:.5s}.r3{animation-delay:1s}
@keyframes leExpand{
  0%{height:96px;opacity:1}
  14%{height:200px;opacity:1;border-color:var(--accent)}
  72%{height:200px;border-color:var(--accent)}
  86%,100%{height:96px;border-color:var(--line)}
}
`
  }
];
