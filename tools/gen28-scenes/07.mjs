// EP.01 空间余 4 + EP.02 图片余 5
export default [
  {
    slug: 'diagonal-pan',
    name: '斜向运镜',
    cn: '斜向运镜',
    ep: 'EP.01',
    cat: 'space',
    catCn: '空间与运镜',
    desc: '横着推太板，竖着推太闷。让镜头斜着穿过去，画面同时有两个方向的动，眼睛就觉得在走。',
    html: `
<div class="dp-scene">
  <div class="dp-world">
    <div class="dp-tile t1"><span>A</span></div>
    <div class="dp-tile t2"><span>B</span></div>
    <div class="dp-tile t3"><span>C</span></div>
    <div class="dp-tile t4"><span>D</span></div>
    <div class="dp-tile t5"><span>E</span></div>
    <div class="dp-tile t6"><span>F</span></div>
  </div>
  <div class="dp-cap"><span class="kicker">DIAGONAL</span><p>斜着走，画面才有速度</p></div>
</div>`,
    css: `
.dp-scene{position:absolute;inset:0;overflow:hidden}
.dp-world{position:absolute;left:-400px;top:-260px;width:2600px;height:1600px;
  display:grid;grid-template-columns:repeat(3,700px);gap:80px;transform:rotate(-8deg);
  animation:dpPan 14s cubic-bezier(.5,.1,.4,.9) infinite}
.dp-tile{width:700px;height:520px;border-radius:26px;border:1px solid var(--line);
  background:var(--card);display:grid;place-items:center;
  box-shadow:0 60px 120px -60px rgba(0,0,0,.7)}
.dp-tile span{font-size:64px;font-weight:900;color:color-mix(in srgb,var(--accent) 55%,transparent)}
.dp-tile:nth-child(2){background:linear-gradient(150deg,#20304E,#4E6BB8)}
.dp-tile:nth-child(4){background:linear-gradient(150deg,#42281a,var(--accent))}
.dp-tile:nth-child(6){background:linear-gradient(150deg,#143434,#2F9C8B)}
.dp-cap{position:absolute;left:130px;bottom:150px}
.dp-cap p{font-size:46px;font-weight:800;margin-top:12px}
@keyframes dpPan{0%{transform:rotate(-8deg) translate(0,0)}100%{transform:rotate(-8deg) translate(-760px,-520px)}}
`
  },
  {
    slug: 'walk-in',
    name: '走进画面',
    cn: '走进画面',
    ep: 'EP.01',
    cat: 'space',
    catCn: '空间与运镜',
    desc: '别只放一张平图。让它先是一张小卡，再一路推近、穿过边框，最后占满整个屏幕，像走进去。',
    html: `
<div class="wi-scene">
  <div class="wi-frame">
    <div class="wi-layer l1"><span>封面</span></div>
    <div class="wi-layer l2"><span>正文</span></div>
    <div class="wi-layer l3"><span>细节</span></div>
  </div>
  <div class="wi-cap">一路走进去</div>
</div>`,
    css: `
.wi-scene{position:absolute;inset:0;perspective:1600px;overflow:hidden;display:grid;place-items:center}
.wi-frame{position:relative;width:1400px;height:790px;transform-style:preserve-3d}
.wi-layer{position:absolute;inset:0;border-radius:24px;overflow:hidden;display:grid;place-items:end start;
  padding:44px;border:1px solid var(--line);
  animation:wiZoom 12s cubic-bezier(.6,0,.35,1) infinite}
.wi-layer span{font-size:26px;letter-spacing:.2em;color:#fff;opacity:.7}
.l1{background:linear-gradient(150deg,#253352,#5F7FD1)}
.l2{background:linear-gradient(150deg,#3A2418,var(--accent));animation-delay:.6s}
.l3{background:linear-gradient(150deg,#122E2C,#2FA391);animation-delay:1.2s}
.l3 span{color:#08110f;opacity:.8}
.wi-cap{position:absolute;bottom:90px;font-size:22px;letter-spacing:.3em;color:var(--mute)}
@keyframes wiZoom{
  0%{opacity:0;transform:translateZ(-900px) scale(.9)}
  12%{opacity:1;transform:translateZ(-600px)}
  45%{opacity:1;transform:translateZ(0) scale(1)}
  72%{opacity:1;transform:translateZ(1100px) scale(1.6)}
  80%,100%{opacity:0;transform:translateZ(1100px) scale(1.8)}
}
`
  },
  {
    slug: 'bg-blur',
    name: '背景虚化',
    cn: '背景虚化',
    ep: 'EP.01',
    cat: 'space',
    catCn: '空间与运镜',
    desc: '背景太抢，字就看不清。把背景推到后面去、糊掉，主体和标题立刻浮起来。',
    html: `
<div class="bb-scene">
  <div class="bb-bg"><i></i><i></i></div>
  <div class="bb-subject"><span>主体</span></div>
  <div class="bb-text">
    <span class="kicker">FOCUS</span>
    <h3>该清的清<br>该糊的糊</h3>
  </div>
</div>`,
    css: `
.bb-scene{position:absolute;inset:0;overflow:hidden;background:var(--deep)}
.bb-bg{position:absolute;inset:0;animation:bbBlur 10s ease-in-out infinite}
.bb-bg i{position:absolute;border-radius:40px;opacity:.9}
.bb-bg i:nth-child(1){left:70px;top:80px;width:900px;height:600px;background:linear-gradient(140deg,#2B3A63,#6F86C9)}
.bb-bg i:nth-child(2){right:60px;bottom:60px;width:760px;height:520px;background:linear-gradient(140deg,#4A2A16,var(--accent))}
.bb-subject{position:absolute;right:230px;top:50%;transform:translateY(-50%);width:560px;height:660px;
  border-radius:30px;background:linear-gradient(150deg,#1B2338,#37456B);display:grid;place-items:end center;
  padding-bottom:40px;font-size:24px;letter-spacing:.3em;color:#9FB0D8;
  box-shadow:0 80px 160px -70px rgba(0,0,0,.9);animation:bbPop 10s ease-in-out infinite}
.bb-text{position:absolute;left:150px;top:50%;transform:translateY(-50%)}
.bb-text h3{font-size:96px;font-weight:900;line-height:1.12;letter-spacing:-.03em;margin-top:18px;
  animation:bbText 10s ease-in-out infinite}
@keyframes bbBlur{0%,100%{filter:blur(0) brightness(.75)}35%,85%{filter:blur(22px) brightness(.5)}}
@keyframes bbPop{0%,100%{transform:translateY(-50%) scale(1)}35%,85%{transform:translateY(-50%) scale(1.02)}}
@keyframes bbText{0%,100%{opacity:.5;letter-spacing:-.03em}35%,85%{opacity:1}}
`
  },
  {
    slug: 'zoom-in-place',
    name: '原位放大',
    cn: '原位放大',
    ep: 'EP.01',
    cat: 'space',
    catCn: '空间与运镜',
    desc: '一屏九张缩略图，讲到哪张，哪张就地从原位放大。别切页，位置不变，观众不丢。',
    html: `
<div class="zp-scene">
  <div class="zp-grid">
    <div class="zp-cell c1"></div><div class="zp-cell c2"></div><div class="zp-cell c3"></div>
    <div class="zp-cell c4"></div><div class="zp-cell c5"></div><div class="zp-cell c6"></div>
    <div class="zp-cell c7"></div><div class="zp-cell c8"></div><div class="zp-cell c9"></div>
  </div>
  <div class="zp-cap">讲到哪张，哪张长出来</div>
</div>`,
    css: `
.zp-scene{position:absolute;inset:0;display:grid;place-items:center}
.zp-grid{display:grid;grid-template-columns:repeat(3,360px);gap:30px}
.zp-cell{width:360px;height:250px;border-radius:20px;border:1px solid var(--line);
  background:linear-gradient(140deg,#26314F,#4C5E8E)}
.zp-cell:nth-child(2n){background:linear-gradient(140deg,#3A2A1C,color-mix(in srgb,var(--accent) 55%,#241a12))}
.zp-cell:nth-child(3n){background:linear-gradient(140deg,#173331,#2B8D7E)}
.c5{position:relative;z-index:3;animation:zpGrow 10s cubic-bezier(.2,.9,.2,1) infinite;
  box-shadow:0 60px 140px -50px var(--glow)}
.zp-cap{position:absolute;bottom:110px;font-size:24px;letter-spacing:.2em;color:var(--mute)}
@keyframes zpGrow{
  0%,12%{transform:scale(1);box-shadow:none}
  26%{transform:scale(1.55);box-shadow:0 60px 160px -40px var(--glow);border-color:var(--accent)}
  62%,80%{transform:scale(1.55);border-color:var(--accent)}
  94%,100%{transform:scale(1)}
}
`
  },
  {
    slug: 'drop-collapse',
    name: '落下收拢',
    cn: '落下收拢',
    ep: 'EP.02',
    cat: 'image',
    catCn: '图片与转场',
    desc: '散在外面的素材，一张张落下来，最后收成整齐一叠。乱到齐的过程本身就是结论。',
    html: `
<div class="dc-scene">
  <div class="dc-pile">
    <div class="dc-card" style="--i:0"></div>
    <div class="dc-card" style="--i:1"></div>
    <div class="dc-card" style="--i:2"></div>
    <div class="dc-card" style="--i:3"></div>
    <div class="dc-card" style="--i:4"></div>
  </div>
  <div class="dc-cap"><span class="kicker">COLLAPSE</span><p>散着是素材，收好才是结构</p></div>
</div>`,
    css: `
.dc-scene{position:absolute;inset:0;display:grid;place-items:center}
.dc-pile{position:relative;width:1000px;height:600px}
.dc-card{position:absolute;left:50%;top:50%;width:520px;height:320px;margin:-160px 0 0 -260px;
  border-radius:24px;border:1px solid var(--line);background:var(--card);
  box-shadow:0 60px 120px -50px rgba(0,0,0,.8);
  animation:dcDrop 9s cubic-bezier(.3,.9,.25,1) infinite;animation-delay:calc(var(--i) * .18s)}
.dc-card:nth-child(1){background:linear-gradient(150deg,#22304D,#5875C4)}
.dc-card:nth-child(2){background:linear-gradient(150deg,#3B2416,var(--accent))}
.dc-card:nth-child(3){background:linear-gradient(150deg,#152F2D,#2F9C8B)}
.dc-card:nth-child(4){background:linear-gradient(150deg,#2E2450,#8B6BD8)}
.dc-card:nth-child(5){background:linear-gradient(150deg,#1C2230,#495470)}
.dc-cap{position:absolute;left:150px;bottom:130px}
.dc-cap p{font-size:40px;font-weight:800;margin-top:10px}
@keyframes dcDrop{
  0%{opacity:0;transform:translate(calc(var(--i) * 240px - 480px), -520px) rotate(calc(var(--i) * 9deg))}
  22%{opacity:1;transform:translate(calc(var(--i) * 26px), calc(var(--i) * -26px)) rotate(calc(var(--i) * 3deg))}
  70%{opacity:1;transform:translate(calc(var(--i) * 10px), calc(var(--i) * -10px)) rotate(calc(var(--i) * 1.4deg))}
  86%,100%{opacity:0;transform:translate(0,0) scale(.94)}
}
`
  },
  {
    slug: 'z-travel',
    name: '纵深穿梭',
    cn: '纵深穿梭',
    ep: 'EP.02',
    cat: 'image',
    catCn: '图片与转场',
    desc: '几张素材要连着看。让它们从远处一张张朝你飞过来、擦身而过，像在画廊里穿行。',
    html: `
<div class="zt-scene">
  <div class="zt-lane">
    <div class="zt-card" style="--i:0"></div>
    <div class="zt-card" style="--i:1"></div>
    <div class="zt-card" style="--i:2"></div>
    <div class="zt-card" style="--i:3"></div>
  </div>
  <div class="zt-cap">穿过去，比切过去爽</div>
</div>`,
    css: `
.zt-scene{position:absolute;inset:0;perspective:1200px;overflow:hidden;display:grid;place-items:center}
.zt-lane{position:relative;width:1600px;height:760px}
.zt-card{position:absolute;left:50%;top:50%;width:520px;height:340px;margin:-170px 0 0 -260px;border-radius:22px;
  background:linear-gradient(150deg,#243150,#5C78CC);border:1px solid var(--line);
  animation:ztFly 8s linear infinite;animation-delay:calc(var(--i) * 1.7s)}
.zt-card:nth-child(2){background:linear-gradient(150deg,#3B2517,var(--accent))}
.zt-card:nth-child(3){background:linear-gradient(150deg,#153230,#2C9B89)}
.zt-card:nth-child(4){background:linear-gradient(150deg,#2A2350,#7C63CE);animation-delay:5.1s}
.zt-cap{position:absolute;bottom:90px;font-size:22px;letter-spacing:.3em;color:var(--mute)}
@keyframes ztFly{
  0%{opacity:0;transform:translate(240px,-90px) translateZ(-2600px) rotate(6deg)}
  18%{opacity:1;transform:translate(120px,-40px) translateZ(-1400px) rotate(3deg)}
  62%{opacity:1;transform:translate(0,0) translateZ(0) rotate(0)}
  82%,100%{opacity:0;transform:translate(-160px,80px) translateZ(1500px) rotate(-6deg)}
}
`
  },
  {
    slug: 'cylinder-spin',
    name: '环筒螺旋',
    cn: '环筒螺旋',
    ep: 'EP.02',
    cat: 'image',
    catCn: '图片与转场',
    desc: '一组素材排成一圈慢慢转。不用一页页翻，转起来就把整组都看完了，还有一点仪式感。',
    html: `
<div class="cy-scene">
  <div class="cy-stage">
    <div class="cy-ring">
      <div class="cy-face f1">01</div><div class="cy-face f2">02</div><div class="cy-face f3">03</div>
      <div class="cy-face f4">04</div><div class="cy-face f5">05</div><div class="cy-face f6">06</div>
    </div>
  </div>
  <div class="cy-cap">转动的时候，节奏跟着走</div>
</div>`,
    css: `
.cy-scene{position:absolute;inset:0;display:grid;place-items:center;perspective:2200px}
.cy-stage{width:1400px;height:760px;display:grid;place-items:center;transform-style:preserve-3d}
.cy-ring{position:relative;width:380px;height:470px;transform-style:preserve-3d;transform:scale(.92);
  animation:cySpin 18s linear infinite}
.cy-face{position:absolute;inset:0;border-radius:20px;border:1px solid var(--line);
  background:var(--card);display:grid;place-items:center;font-size:56px;font-weight:900;color:var(--accent);
  backface-visibility:hidden}
.f1{transform:rotateY(0deg) translateZ(560px)}
.f2{transform:rotateY(60deg) translateZ(560px)}
.f3{transform:rotateY(120deg) translateZ(560px)}
.f4{transform:rotateY(180deg) translateZ(560px)}
.f5{transform:rotateY(240deg) translateZ(560px)}
.f6{transform:rotateY(300deg) translateZ(560px)}
.f3{background:linear-gradient(150deg,#3A2517,var(--accent));color:#12131a}
.f6{background:linear-gradient(150deg,#153230,#2C9B89);color:#08110f}
.cy-cap{position:absolute;bottom:80px;font-size:22px;letter-spacing:.28em;color:var(--mute)}
@keyframes cySpin{from{transform:rotateY(0)}to{transform:rotateY(360deg)}}
`
  },
  {
    slug: 'zoom-yield',
    name: '放大让位',
    cn: '放大让位',
    ep: 'EP.02',
    cat: 'image',
    catCn: '图片与转场',
    desc: '新内容进来，旧内容别硬切走。让它缩小、侧一点身让开位置，画面里同时有两层信息。',
    html: `
<div class="zy-scene">
  <div class="zy-old"><span>上一屏</span></div>
  <div class="zy-new"><span>这一屏</span><b>新内容进来，旧的退半步</b></div>
  <div class="zy-cap">让位，不是消失</div>
</div>`,
    css: `
.zy-scene{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden}
.zy-old{position:absolute;width:1200px;height:680px;border-radius:28px;
  background:linear-gradient(150deg,#2A3450,#5A6B96);display:grid;place-items:end start;padding:40px;
  font-size:22px;letter-spacing:.3em;color:#9FB0D8;
  animation:zyOld 10s cubic-bezier(.3,.9,.2,1) infinite}
.zy-new{position:absolute;width:1000px;height:600px;border-radius:28px;display:flex;flex-direction:column;
  justify-content:center;gap:18px;padding:70px;background:linear-gradient(150deg,#3B2517,var(--accent));
  box-shadow:0 80px 160px -60px rgba(0,0,0,.9);color:#151007;
  animation:zyNew 10s cubic-bezier(.3,.9,.2,1) infinite}
.zy-new span{font-size:22px;letter-spacing:.3em;opacity:.7}
.zy-new b{font-size:62px;font-weight:900;line-height:1.2;letter-spacing:-.02em}
.zy-cap{position:absolute;bottom:80px;font-size:22px;letter-spacing:.28em;color:var(--mute)}
@keyframes zyOld{
  0%,18%{transform:none;opacity:1;filter:none}
  40%,88%{transform:scale(.92) translate(-460px,-70px) rotate(-2deg);opacity:.55;filter:blur(1px)}
  100%{transform:none;opacity:1}
}
@keyframes zyNew{
  0%,20%{transform:scale(.2) translateY(160px);opacity:0}
  42%{transform:scale(1.02) translateY(0);opacity:1}
  46%,88%{transform:scale(1);opacity:1}
  100%{transform:scale(.2) translateY(160px);opacity:0}
}
`
  },
  {
    slug: 'bg-recolor',
    name: '背景换色',
    cn: '背景换色',
    ep: 'EP.02',
    cat: 'image',
    catCn: '图片与转场',
    desc: '主体不动，只换背景的颜色。情绪变了、章节变了，观众知道翻篇了，注意力还在原处。',
    html: `
<div class="bc-scene">
  <div class="bc-layer l-b"><span>前一段</span></div>
  <div class="bc-layer l-c"><span>这一段</span></div>
  <div class="bc-card"><b>同一张卡</b><span>只换底色</span></div>
</div>`,
    css: `
.bc-scene{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center}
.bc-layer{position:absolute;inset:0;display:grid;place-items:end start;padding:50px;
  font-size:22px;letter-spacing:.3em;color:#fff}
.l-b{background:radial-gradient(120% 100% at 20% 10%,#2C3A63,#111726)}
.l-c{background:radial-gradient(120% 100% at 80% 90%,#5A2F12,#241206);
  animation:bcWipe 9s cubic-bezier(.6,0,.35,1) infinite}
.bc-layer span{opacity:.5}
.bc-card{position:relative;width:760px;height:460px;border-radius:30px;background:rgba(255,255,255,.06);
  border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(14px);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#fff}
.bc-card b{font-size:76px;font-weight:900;letter-spacing:-.02em}
.bc-card span{font-size:26px;letter-spacing:.26em;opacity:.65}
@keyframes bcWipe{
  0%,28%{clip-path:circle(0% at 60% 40%)}
  60%,88%{clip-path:circle(120% at 60% 40%)}
  100%{clip-path:circle(0% at 60% 40%)}
}
`
  }
];
