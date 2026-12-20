// EP.05 文字与标题 · 前 14 张
export default [
  {
    slug: 'number-lead',
    name: '编号引出',
    cn: '编号引出',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '先砸一个巨大的序号，标题从它背后滑出来。观众先知道"第几"，再知道"讲什么"。',
    html: `
<div class="nl-scene">
  <div class="nl-num">03</div>
  <div class="nl-title"><span class="kicker">CHAPTER</span><h3>结构怎么排</h3></div>
</div>`,
    css: `
.nl-scene{position:absolute;inset:0;display:flex;align-items:center;padding:0 170px;gap:40px;overflow:hidden}
.nl-num{font-size:520px;font-weight:900;line-height:.8;letter-spacing:-.06em;color:var(--accent);
  opacity:.9;animation:nlNum 9s cubic-bezier(.4,0,.3,1) infinite}
.nl-title{position:relative;animation:nlTitle 9s cubic-bezier(.3,.9,.2,1) infinite}
.nl-title h3{font-size:96px;font-weight:900;letter-spacing:-.03em;margin-top:14px}
.nl-title:before{content:"";position:absolute;left:-40px;top:0;bottom:0;width:4px;background:var(--accent)}
@keyframes nlNum{0%{transform:translateX(-160px);opacity:0}18%,88%{transform:none;opacity:.9}100%{transform:none;opacity:0}}
@keyframes nlTitle{0%,10%{transform:translateX(-60px);opacity:0}26%,88%{transform:none;opacity:1}100%{opacity:0}}
`
  },
  {
    slug: 'line-swap',
    name: '逐行替换',
    cn: '逐行替换',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '同一句话有两个版本。让上一版一行行往下走、下一版一行行顶上来，对比就很干净。',
    html: `
<div class="ls-scene">
  <div class="ls-col old">
    <p>第一版标题</p><p>讲功能讲参数</p><p>没人记得住</p>
  </div>
  <div class="ls-col new">
    <p>第二版标题</p><p>讲结果讲变化</p><p>一句就够</p>
  </div>
</div>`,
    css: `
.ls-scene{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 240px}
.ls-col{position:absolute;left:240px;right:240px}
.ls-col p{margin:0;font-size:88px;font-weight:900;line-height:1.28;letter-spacing:-.03em}
.old{top:230px;color:color-mix(in srgb,var(--ink) 38%,transparent);animation:lsOld 9s cubic-bezier(.4,0,.3,1) infinite}
.old p:nth-child(2){opacity:.7}.old p:nth-child(3){opacity:.45}
.new{top:230px;color:var(--ink);animation:lsNew 9s cubic-bezier(.4,0,.3,1) infinite}
.new p:nth-child(2){color:var(--accent)}
@keyframes lsOld{0%,22%{transform:none;opacity:1}50%,100%{transform:translateY(70px);opacity:0}}
@keyframes lsNew{0%,30%{transform:translateY(-70px);opacity:0}56%,92%{transform:none;opacity:1}100%{opacity:0}}
`
  },
  {
    slug: 'sticky-title',
    name: '标题吸顶',
    cn: '标题吸顶',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '讲到后面，观众忘了这章在讲什么。让标题缩成一个小条钉在角上，内容滚过去它还在。',
    html: `
<div class="st-scene">
  <div class="st-title">第三章 · 结构怎么排</div>
  <div class="st-feed">
    <div class="st-line"></div><div class="st-line w2"></div><div class="st-line w3"></div>
    <div class="st-line"></div><div class="st-line w2"></div>
  </div>
</div>`,
    css: `
.st-scene{position:absolute;inset:0;overflow:hidden}
.st-title{position:absolute;left:170px;top:130px;font-size:96px;font-weight:900;letter-spacing:-.03em;
  transform-origin:left top;animation:stPin 11s cubic-bezier(.4,0,.3,1) infinite}
.st-feed{position:absolute;left:170px;right:170px;top:420px;display:flex;flex-direction:column;gap:26px;
  animation:stScroll 11s linear infinite}
.st-line{height:120px;border-radius:20px;background:var(--card);border:1px solid var(--line)}
.st-line.w2{width:82%}.st-line.w3{width:64%}
@keyframes stPin{
  0%,24%{transform:none;font-size:96px;color:var(--ink);background:transparent;padding:0;border-radius:0}
  38%,100%{transform:scale(.28);color:var(--accent);font-weight:800}
}
@keyframes stScroll{0%,22%{transform:translateY(0)}100%{transform:translateY(-700px)}}
`
  },
  {
    slug: 'glyph-window',
    name: '字形镂空',
    cn: '字形镂空',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '字不只是白的。把一段画面塞进字的笔画里，标题本身就变成画面的窗口。',
    html: `
<div class="gw-scene">
  <div class="gw-bg"></div>
  <div class="gw-word">看</div>
  <div class="gw-sub">字里能装画面</div>
</div>`,
    css: `
.gw-scene{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;background:var(--deep)}
.gw-bg{position:absolute;inset:0;background:
  radial-gradient(60% 60% at 30% 30%,#5C78CC,transparent),
  radial-gradient(60% 60% at 75% 70%,var(--accent),transparent),
  linear-gradient(160deg,#101521,#1B2436);
  animation:gwDrift 14s ease-in-out infinite alternate}
.gw-word{position:relative;font-size:640px;font-weight:900;line-height:1;letter-spacing:-.06em;
  background:linear-gradient(150deg,#FFFFFF,#A9BEF0 40%,#FFD9A8);
  -webkit-background-clip:text;background-clip:text;color:transparent;
  -webkit-text-stroke:0;filter:drop-shadow(0 40px 80px rgba(0,0,0,.6));
  animation:gwIn 9s cubic-bezier(.3,.9,.2,1) infinite}
.gw-sub{position:absolute;bottom:120px;font-size:26px;letter-spacing:.3em;color:rgba(255,255,255,.55)}
@keyframes gwDrift{from{transform:scale(1) translate(0,0)}to{transform:scale(1.15) translate(-40px,-30px)}}
@keyframes gwIn{0%{opacity:0;transform:scale(.86);letter-spacing:.1em}18%,88%{opacity:1;transform:none;letter-spacing:-.06em}100%{opacity:0}}
`
  },
  {
    slug: 'mixed-weight',
    name: '虚实混排',
    cn: '虚实混排',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '一句话全是实心字，看着平。让一部分变成描边、一部分变成实色，层次立刻出来。',
    html: `
<div class="mw-scene">
  <h3 class="mw-line">
    <span class="hollow">先想清楚</span><span class="solid">给谁看</span><br>
    <span class="solid2">再决定</span><span class="hollow">怎么拍</span>
  </h3>
</div>`,
    css: `
.mw-scene{position:absolute;inset:0;display:grid;place-items:center}
.mw-line{margin:0;font-size:128px;font-weight:900;line-height:1.5;letter-spacing:-.04em;text-align:center;
  animation:mwIn 9s cubic-bezier(.3,.9,.2,1) infinite}
.hollow{color:color-mix(in srgb,var(--ink) 34%,transparent)}
.solid{color:var(--ink)}
.solid2{color:var(--accent)}
@keyframes mwIn{0%{opacity:0;transform:translateY(30px);filter:blur(6px)}16%,88%{opacity:1;transform:none;filter:none}100%{opacity:0}}
`
  },
  {
    slug: 'marquee-strip',
    name: '跑马字条',
    cn: '跑马字条',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '关键词太多，一个一个讲太慢。让它们排成两条反向跑的字条，一次把气氛铺满。',
    html: `
<div class="mq-scene">
  <div class="mq-row r1"><div class="mq-track">选题 · 结构 · 画面 · 节奏 · 声音 · 收尾 · 选题 · 结构 · 画面 · 节奏 · 声音 · 收尾 · </div></div>
  <div class="mq-row r2"><div class="mq-track">3 秒结论 · 一屏一件事 · 结尾给动作 · 3 秒结论 · 一屏一件事 · 结尾给动作 · </div></div>
  <div class="mq-center">六个词<br>一条片子</div>
</div>`,
    css: `
.mq-scene{position:absolute;inset:0;overflow:hidden}
.mq-row{position:absolute;left:-40px;right:-40px;overflow:hidden;white-space:nowrap}
.r1{top:290px;transform:rotate(-2deg);border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:22px 0}
.r2{top:690px;transform:rotate(1.5deg);opacity:.5}
.mq-track{display:inline-block;font-size:56px;font-weight:900;letter-spacing:.02em;
  animation:mqLeft 16s linear infinite}
.r2 .mq-track{font-size:34px;font-weight:600;color:var(--mute);animation:mqRight 20s linear infinite}
.mq-center{position:absolute;left:50%;top:470px;transform:translateX(-50%);text-align:center;
  font-size:46px;font-weight:900;line-height:1.3;padding:26px 46px;border-radius:20px;letter-spacing:-.01em;
  background:var(--deep);border:1px solid color-mix(in srgb,var(--accent) 40%,transparent);
  box-shadow:0 0 0 22px color-mix(in srgb,var(--deep) 88%,transparent)}
@keyframes mqLeft{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes mqRight{from{transform:translateX(-50%)}to{transform:translateX(0)}}
`
  },
  {
    slug: 'word-emphasis',
    name: '重词放大',
    cn: '重词放大',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '一句普通的话没什么劲。把那一个词单独放大、变橙、顶起来，整句就有了重心。',
    html: `
<div class="we-scene">
  <p class="we-line">这一屏只需要<span class="we-key">一个</span>重点</p>
</div>`,
    css: `
.we-scene{position:absolute;inset:0;display:grid;place-items:center}
.we-line{font-size:84px;font-weight:800;letter-spacing:-.03em;color:color-mix(in srgb,var(--ink) 60%,transparent);
  display:inline-flex;align-items:center;gap:10px;margin:0}
.we-key{display:inline-block;font-size:118px;font-weight:900;line-height:1.1;color:var(--accent);
  letter-spacing:-.02em;transform-origin:center;animation:wePop 8s cubic-bezier(.2,1.4,.3,1) infinite}
@keyframes wePop{
  0%{transform:scale(.4) translateY(20px);opacity:0}
  14%{transform:scale(1.1) translateY(0);opacity:1}
  22%,86%{transform:scale(1) translateY(0);opacity:1}
  100%{transform:scale(1);opacity:0}
}
`
  },
  {
    slug: 'sentence-invert',
    name: '整句翻色',
    cn: '整句翻色',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '一句白字，讲到它时从中间翻一圈色。不用加箭头，观众的视线自己就过去了。',
    html: `
<div class="si-scene">
  <div class="si-wrap">
    <span class="si-base">先给结论，</span><span class="si-inv">再讲原因。</span>
  </div>
</div>`,
    css: `
.si-scene{position:absolute;inset:0;display:grid;place-items:center}
.si-wrap{font-size:104px;font-weight:900;letter-spacing:-.03em;position:relative}
.si-base{color:var(--ink);opacity:.35}
.si-inv{position:relative;color:#14100a;z-index:2}
.si-inv:before{content:"";position:absolute;z-index:-1;left:-20px;right:-20px;top:-8px;bottom:-8px;border-radius:18px;
  background:var(--accent);clip-path:circle(0% at 30% 50%);animation:siWipe 8s cubic-bezier(.5,0,.3,1) infinite}
@keyframes siWipe{
  0%,18%{clip-path:circle(0% at 30% 50%)}
  46%,86%{clip-path:circle(140% at 30% 50%)}
  100%{clip-path:circle(0% at 30% 50%)}
}
`
  },
  {
    slug: 'stats-collapse',
    name: '多项收拢',
    cn: '多项收拢',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '六个零散数据没法定论。让它们从六处飞到一起，合成一个大数字，结论就出来了。',
    html: `
<div class="sc2-scene">
  <div class="sc2-tile" style="--i:0;--mx:660px;--my:330px">1,240</div>
  <div class="sc2-tile" style="--i:1;--mx:230px;--my:370px">980</div>
  <div class="sc2-tile" style="--i:2;--mx:-180px;--my:290px">2,310</div>
  <div class="sc2-tile" style="--i:3;--mx:560px;--my:-170px">760</div>
  <div class="sc2-tile" style="--i:4;--mx:60px;--my:-210px">1,880</div>
  <div class="sc2-tile" style="--i:5;--mx:-400px;--my:-120px">430</div>
  <div class="sc2-total"><b>7,600</b><span>六项合计</span></div>
</div>`,
    css: `
.sc2-scene{position:absolute;inset:0}
.sc2-tile{position:absolute;padding:24px 34px;border-radius:16px;background:var(--card);border:1px solid var(--line);
  font-size:30px;font-weight:700;font-variant-numeric:tabular-nums;
  animation:sc2In 9s cubic-bezier(.4,0,.3,1) infinite;animation-delay:calc(var(--i) * .12s)}
.sc2-tile:nth-child(1){left:180px;top:150px}
.sc2-tile:nth-child(2){left:620px;top:110px}
.sc2-tile:nth-child(3){left:1180px;top:190px}
.sc2-tile:nth-child(4){left:280px;top:700px}
.sc2-tile:nth-child(5){left:780px;top:760px}
.sc2-tile:nth-child(6){left:1340px;top:680px}
.sc2-total{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;opacity:0;
  animation:sc2Total 9s cubic-bezier(.3,.9,.2,1) infinite}
.sc2-total b{font-size:230px;font-weight:900;line-height:.9;letter-spacing:-.05em;
  font-variant-numeric:tabular-nums;color:var(--accent)}
.sc2-total span{font-size:26px;letter-spacing:.22em;color:var(--mute)}
@keyframes sc2In{0%,14%{opacity:1;transform:none}50%,100%{opacity:0;transform:translate(var(--mx),var(--my)) scale(.4)}}
@keyframes sc2Total{0%,48%{opacity:0;transform:translate(-50%,-50%) scale(.8)}56%,88%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0}}
`
  },
  {
    slug: 'conclusion-chip',
    name: '结论落定',
    cn: '结论落定',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '讲完一段，需要一个落地动作。给一条结论条"压"下来，观众知道这段结束了。',
    html: `
<div class="cc2-scene">
  <div class="cc2-body"></div>
  <div class="cc2-body b2"></div>
  <div class="cc2-body b3"></div>
  <div class="cc2-chip"><span>结论</span><b>一屏只说一件事</b></div>
</div>`,
    css: `
.cc2-scene{position:absolute;inset:0;padding:140px 180px}
.cc2-body{height:130px;border-radius:20px;background:color-mix(in srgb,var(--ink) 6%,transparent);
  border:1px solid var(--line);margin-bottom:28px}
.b2{width:86%}.b3{width:68%}
.cc2-chip{position:absolute;left:180px;right:180px;bottom:150px;display:flex;align-items:center;gap:30px;
  padding:40px 50px;border-radius:22px;background:var(--accent);color:#151007;
  box-shadow:0 50px 110px -40px var(--glow);transform-origin:bottom center;
  animation:cc2Drop 9s cubic-bezier(.3,1.3,.35,1) infinite}
.cc2-chip span{font-size:22px;letter-spacing:.24em;opacity:.65}
.cc2-chip b{font-size:62px;font-weight:900;letter-spacing:-.02em}
@keyframes cc2Drop{
  0%,20%{opacity:0;transform:translateY(-260px) scaleY(.6)}
  34%{opacity:1;transform:translateY(0) scaleY(1)}
  40%{transform:translateY(-14px)}
  46%,88%{transform:none;opacity:1}
  100%{opacity:0;transform:translateY(20px)}
}
`
  },
  {
    slug: 'breath-hold',
    name: '呼吸停留',
    cn: '呼吸停留',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '一句要让人想一下的话，别急着走。让它慢慢浮、慢慢放大，留三秒给观众反应。',
    html: `
<div class="bh-scene">
  <div class="bh-text">
    <span class="kicker">停一下</span>
    <h3>观众记住的<br>永远只有一句</h3>
  </div>
</div>`,
    css: `
.bh-scene{position:absolute;inset:0;display:grid;place-items:center}
.bh-text{text-align:center;animation:bhFloat 8s ease-in-out infinite}
.bh-text h3{font-size:108px;font-weight:900;line-height:1.24;letter-spacing:-.035em;margin-top:20px}
.bh-scene:before{content:"";position:absolute;width:1100px;height:1100px;border-radius:50%;
  background:radial-gradient(circle,color-mix(in srgb,var(--accent) 16%,transparent),transparent 65%);
  animation:bhGlow 8s ease-in-out infinite}
@keyframes bhFloat{0%,100%{transform:translateY(6px) scale(.985)}50%{transform:translateY(-8px) scale(1.015)}}
@keyframes bhGlow{0%,100%{opacity:.5;transform:scale(.94)}50%{opacity:.9;transform:scale(1.06)}}
`
  },
  {
    slug: 'scroll-brighten',
    name: '滚动渐亮',
    cn: '滚动渐亮',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '一大段字一次全亮，眼睛不知道看哪。让每行在滚到中间时才亮，读到哪亮到哪。',
    html: `
<div class="sb2-scene">
  <div class="sb2-list">
    <p>第一行：先把结论摆出来</p>
    <p>第二行：再给三条理由</p>
    <p>第三行：每条配一个例子</p>
    <p>第四行：最后落到动作上</p>
    <p>第五行：整段就这一段</p>
  </div>
</div>`,
    css: `
.sb2-scene{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden}
.sb2-list{width:1200px}
.sb2-list p{margin:0;font-size:64px;font-weight:800;line-height:1.9;letter-spacing:-.02em;
  color:color-mix(in srgb,var(--ink) 16%,transparent);
  animation:sb2Lit 10s linear infinite}
.sb2-list p:nth-child(2){animation-delay:.7s}
.sb2-list p:nth-child(3){animation-delay:1.4s}
.sb2-list p:nth-child(4){animation-delay:2.1s}
.sb2-list p:nth-child(5){animation-delay:2.8s}
@keyframes sb2Lit{0%{color:color-mix(in srgb,var(--ink) 16%,transparent);transform:none}
  10%,40%{color:var(--ink);transform:translateX(10px)}
  70%,100%{color:color-mix(in srgb,var(--ink) 16%,transparent);transform:none}}
`
  },
  {
    slug: 'char-sweep',
    name: '逐字扫亮',
    cn: '逐字扫亮',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '一句话要跟着声音走。让字一个一个亮起来、轻轻抬高，读到哪里，亮到哪里。',
    html: `
<div class="cs3-scene">
  <div class="cs3-line" id="cs3Line"></div>
  <div class="cs3-cap">跟着声音走</div>
</div>`,
    css: `
.cs3-scene{position:absolute;inset:0;display:grid;place-items:center}
.cs3-line{font-size:110px;font-weight:900;letter-spacing:-.02em;display:flex}
.cs3-line span{display:inline-block;color:color-mix(in srgb,var(--ink) 14%,transparent);
  animation:cs3Light 9s ease infinite}
.cs3-cap{position:absolute;bottom:130px;font-size:24px;letter-spacing:.26em;color:var(--mute)}
@keyframes cs3Light{0%{color:color-mix(in srgb,var(--ink) 14%,transparent);transform:none}
  6%,26%{color:var(--accent);transform:translateY(-10px)}
  40%,100%{color:var(--ink);transform:none}}
`,
    js: `
const t='一句一句读，字跟着亮';
const el=document.getElementById('cs3Line');
el.innerHTML=[...t].map((c,i)=>'<span style="animation-delay:'+(i*0.14).toFixed(2)+'s">'+(c===' '?'&nbsp;':c)+'</span>').join('');
`
  },
  {
    slug: 'highlight-block',
    name: '底块跟随',
    cn: '底块跟随',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '讲到哪个词，那个词下面就有一块底色跟过去。不用换字，视线跟着块走。',
    html: `
<div class="hb-scene">
  <p class="hb-line">先想清楚，<i style="--d:0">再动手</i>，最后<i style="--d:1">才好看</i></p>
</div>`,
    css: `
.hb-scene{position:absolute;inset:0;display:grid;place-items:center}
.hb-line{position:relative;margin:0;font-size:96px;font-weight:900;letter-spacing:-.03em;
  color:color-mix(in srgb,var(--ink) 45%,transparent)}
.hb-line i{font-style:normal;position:relative;z-index:2;color:#151007;display:inline-block}
.hb-line i:before{content:"";position:absolute;z-index:-1;inset:-10px -14px;border-radius:14px;
  background:var(--accent);transform:scaleX(0);transform-origin:left center;
  box-shadow:0 30px 70px -30px var(--glow);
  animation:hbBlk 8s cubic-bezier(.5,0,.3,1) infinite;animation-delay:calc(var(--d) * 1.9s)}
@keyframes hbBlk{0%,8%{transform:scaleX(0)}16%,86%{transform:scaleX(1)}100%{transform:scaleX(0)}}
`
  }
];
