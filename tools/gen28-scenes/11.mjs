// EP.05 文字与标题 · 后 13 张
export default [
  {
    slug: 'underline-jump',
    name: '下划跳转',
    cn: '下划跳转',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '一句话里有两个重点。让下划线从第一个词弹到第二个词，比直接加粗灵活。',
    html: `
<div class="uj-scene">
  <p class="uj-line">先<span class="u" style="--d:0">选题</span>，再<span class="u" style="--d:1">结构</span>，最后配画面</p>
</div>`,
    css: `
.uj-scene{position:absolute;inset:0;display:grid;place-items:center}
.uj-line{font-size:104px;font-weight:900;letter-spacing:-.03em;margin:0;color:color-mix(in srgb,var(--ink) 55%,transparent)}
.uj-line .u{position:relative;color:var(--ink);display:inline-block}
.uj-line .u:after{content:"";position:absolute;left:0;right:0;bottom:6px;height:12px;border-radius:6px;
  background:var(--accent);transform-origin:left center;transform:scaleX(0);
  animation:ujUnder 8s cubic-bezier(.5,0,.3,1) infinite;animation-delay:calc(var(--d) * 2.4s)}
@keyframes ujUnder{0%{transform:scaleX(0)}14%,86%{transform:scaleX(1)}100%{transform:scaleX(0)}}
`
  },
  {
    slug: 'word-replace',
    name: '新旧替换',
    cn: '新旧替换',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '一句话只改一个词，意思全变。让旧词划掉、新词顶上来，改动的力量就出来了。',
    html: `
<div class="wr-scene">
  <p class="wr-line">这一屏要让人<span class="wr-slot"><span class="wr-old">看完</span><span class="wr-new">记住</span></span></p>
</div>`,
    css: `
.wr-scene{position:absolute;inset:0;display:grid;place-items:center}
.wr-line{font-size:96px;font-weight:900;letter-spacing:-.03em;margin:0;position:relative}
.wr-slot{position:relative;display:inline-block}
.wr-old{color:color-mix(in srgb,var(--ink) 55%,transparent);animation:wrOld 8s ease infinite}
.wr-old:after{content:"";position:absolute;left:-6px;right:-6px;top:52%;height:8px;border-radius:4px;
  background:#E2564A;transform:scaleX(0);transform-origin:left;
  animation:wrStrike 8s ease infinite}
.wr-new{position:absolute;left:0;top:0;color:var(--accent);opacity:0;white-space:nowrap;
  animation:wrNew 8s cubic-bezier(.3,.9,.2,1) infinite}
@keyframes wrOld{0%,18%{opacity:1}40%,100%{opacity:.6}}
@keyframes wrStrike{0%,10%{transform:scaleX(0)}22%,100%{transform:scaleX(1)}}
@keyframes wrNew{0%,26%{opacity:0;transform:translateY(26px)}42%,88%{opacity:1;transform:none}100%{opacity:0}}
`
  },
  {
    slug: 'skeleton-sweep',
    name: '骨架扫出',
    cn: '骨架扫出',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '先出占位条，再一道光扫过去变成真文字。像加载，也像内容自己被写出来。',
    html: `
<div class="sk-scene">
  <div class="sk-wrap">
    <div class="sk-skel s1"></div>
    <div class="sk-skel s2"></div>
    <div class="sk-skel s3"></div>
    <div class="sk-real">
      <h3>标题先占位</h3>
      <p>内容再慢慢长出来</p>
    </div>
    <div class="sk-sweep"></div>
  </div>
</div>`,
    css: `
.sk-scene{position:absolute;inset:0;display:grid;place-items:center}
.sk-wrap{position:relative;width:1100px;height:420px;border-radius:26px;border:1px solid var(--line);
  background:var(--card);padding:60px 64px;overflow:hidden}
.sk-skel{position:absolute;border-radius:10px;background:color-mix(in srgb,var(--ink) 12%,transparent);
  animation:skHide 9s ease infinite}
.s1{left:64px;top:60px;width:560px;height:64px}
.s2{left:64px;top:160px;width:900px;height:26px;animation-delay:.1s}
.s3{left:64px;top:210px;width:760px;height:26px;animation-delay:.2s}
.sk-real{position:absolute;left:64px;top:56px;opacity:0;animation:skReal 9s ease infinite}
.sk-real h3{font-size:64px;font-weight:900;letter-spacing:-.02em;margin:0 0 22px}
.sk-real p{font-size:28px;color:var(--mute);margin:0;line-height:1.9}
.sk-sweep{position:absolute;top:0;bottom:0;width:240px;
  background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--accent) 30%,transparent),transparent);
  animation:skSweep 9s cubic-bezier(.5,0,.3,1) infinite}
@keyframes skHide{0%,28%{opacity:1}40%,100%{opacity:0}}
@keyframes skReal{0%,34%{opacity:0;filter:blur(4px)}46%,90%{opacity:1;filter:none}100%{opacity:0}}
@keyframes skSweep{0%,20%{left:-260px;opacity:0}24%{opacity:1}52%{left:1120px;opacity:0}100%{left:1120px;opacity:0}}
`
  },
  {
    slug: 'list-typewriter',
    name: '逐条生成',
    cn: '逐条生成',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '规则一条条出现，还带一个打勾的节拍。列表不是静态的，它是在"被写下来"。',
    html: `
<div class="lt-scene">
  <div class="lt-head"><span class="kicker">RULES</span><h3>三条就够</h3></div>
  <div class="lt-item" style="--d:0"><i></i>一屏一件事</div>
  <div class="lt-item" style="--d:1"><i></i>先给结论</div>
  <div class="lt-item" style="--d:2"><i></i>结尾给动作</div>
</div>`,
    css: `
.lt-scene{position:absolute;inset:0;padding:130px 200px}
.lt-head h3{font-size:64px;font-weight:900;margin-top:12px;letter-spacing:-.02em}
.lt-item{display:flex;align-items:center;gap:24px;font-size:44px;font-weight:700;
  margin-top:56px;opacity:0;transform:translateX(-20px);
  animation:ltIn 9s cubic-bezier(.3,.9,.2,1) infinite;animation-delay:calc(var(--d) * .9s)}
.lt-item i{width:38px;height:38px;border-radius:10px;border:2px solid var(--line);position:relative}
.lt-item i:after{content:"";position:absolute;left:12px;top:4px;width:9px;height:17px;
  border:3px solid var(--accent);border-top:0;border-left:0;transform:rotate(40deg) scale(0);
  transform-origin:center;animation:ltCheck 9s ease infinite;animation-delay:calc(var(--d) * .9s + .5s)}
@keyframes ltIn{0%{opacity:0;transform:translateX(-24px)}10%,86%{opacity:1;transform:none}100%{opacity:0}}
@keyframes ltCheck{0%{transform:rotate(40deg) scale(0)}12%,100%{transform:rotate(40deg) scale(1)}}
`
  },
  {
    slug: 'card-fan',
    name: '逐张发牌',
    cn: '逐张发牌',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '一堆名字要念完，别一次排开。让它们像发牌一样，一张张摊成一个扇面。',
    html: `
<div class="cf-scene">
  <div class="cf-card" style="--i:-3;--y:54px">选题</div>
  <div class="cf-card" style="--i:-2;--y:36px">结构</div>
  <div class="cf-card" style="--i:-1;--y:18px">画面</div>
  <div class="cf-card" style="--i:0;--y:0px">节奏</div>
  <div class="cf-card" style="--i:1;--y:18px">声音</div>
  <div class="cf-card" style="--i:2;--y:36px">收尾</div>
  <div class="cf-card" style="--i:3;--y:54px">发布</div>
</div>`,
    css: `
.cf-scene{position:absolute;inset:0;display:grid;place-items:center;perspective:1400px}
.cf-card{position:absolute;width:300px;height:430px;border-radius:22px;background:var(--card);
  border:1px solid var(--line);display:flex;align-items:flex-start;padding:34px;
  font-size:34px;font-weight:800;box-shadow:0 50px 100px -50px rgba(0,0,0,.8);
  transform-origin:center bottom;
  animation:cfDeal 9s cubic-bezier(.3,.9,.2,1) infinite;
  animation-delay:calc((var(--i) + 3) * .16s)}
.cf-card:nth-child(7),.cf-card:nth-child(1){background:linear-gradient(160deg,#3A2517,var(--accent));color:#14100a}
@keyframes cfDeal{
  0%{opacity:0;transform:translateY(220px) rotate(0)}
  16%,86%{opacity:1;transform:translateX(calc(var(--i) * 168px)) translateY(var(--y))
    rotate(calc(var(--i) * 5deg))}
  100%{opacity:0;transform:translateY(220px)}
}
`
  },
  {
    slug: 'stack-expand',
    name: '叠条展开',
    cn: '叠条展开',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '折叠的条目像一叠纸。让它一条条往两边拉开，观众看到里面原来有这么多层。',
    html: `
<div class="se-scene">
  <div class="se-row r1">开头 · 3 秒结论</div>
  <div class="se-row r2">中段 · 三步论证</div>
  <div class="se-row r3">结尾 · 一句行动</div>
</div>`,
    css: `
.se-scene{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;
  align-items:center;gap:0}
.se-row{width:1000px;padding:34px 46px;border-radius:18px;background:var(--card);
  border:1px solid var(--line);font-size:38px;font-weight:700;
  animation:seOpen 9s cubic-bezier(.3,.9,.2,1) infinite}
.r1{margin-bottom:-58px;z-index:3;animation-delay:0s;--y:-110}
.r2{margin-bottom:-58px;z-index:2;animation-delay:.35s;background:linear-gradient(150deg,#2A3450,#54679B);--y:0}
.r3{z-index:1;animation-delay:.7s;background:linear-gradient(150deg,#3A2517,var(--accent));color:#14100a;--y:110}
@keyframes seOpen{
  0%{transform:translateY(0) rotate(0);opacity:1}
  20%,86%{transform:translateY(calc(var(--y,0) * 1px)) rotate(0)}
  100%{transform:translateY(0)}
}
`
  },
  {
    slug: 'dot-to-pill',
    name: '圆点拉开',
    cn: '圆点拉开',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '一个圆点不够说事。让它横向拉开变成胶囊，文字跟着出来，极简但很有节奏。',
    html: `
<div class="dp2-scene">
  <div class="dp2-pill"><span>从点什么都没有，到一句话</span></div>
  <div class="dp2-dot"></div>
</div>`,
    css: `
.dp2-scene{position:absolute;inset:0;display:grid;place-items:center}
.dp2-pill{width:64px;height:64px;border-radius:999px;background:var(--accent);
  display:flex;align-items:center;justify-content:center;overflow:hidden;
  box-shadow:0 40px 90px -40px var(--glow);
  animation:dp2Open 9s cubic-bezier(.4,0,.3,1) infinite}
.dp2-pill span{font-size:34px;font-weight:800;color:#151007;white-space:nowrap;opacity:0;
  animation:dp2Text 9s ease infinite}
.dp2-dot{position:absolute;width:14px;height:14px;border-radius:50%;background:var(--accent);opacity:0}
@keyframes dp2Open{
  0%,14%{width:64px;height:64px;border-radius:999px}
  26%,88%{width:760px;height:96px;border-radius:999px}
  100%{width:64px;height:64px;opacity:0}
}
@keyframes dp2Text{0%,24%{opacity:0}38%,86%{opacity:1}100%{opacity:0}}
`
  },
  {
    slug: 'checklist-done',
    name: '讲过打勾',
    cn: '讲过打勾',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '清单不是摆设。讲完一条就划一条、打一个勾，进度感本身就是内容。',
    html: `
<div class="ck-scene">
  <div class="ck-head">今天的四件事</div>
  <div class="ck-item" style="--d:0"><i></i><span>定选题</span></div>
  <div class="ck-item" style="--d:1"><i></i><span>写骨架</span></div>
  <div class="ck-item" style="--d:2"><i></i><span>配三条画面</span></div>
  <div class="ck-item" style="--d:3"><i></i><span>导出第一条</span></div>
</div>`,
    css: `
.ck-scene{position:absolute;inset:0;padding:120px 220px}
.ck-head{font-size:30px;letter-spacing:.22em;color:var(--mute);padding-bottom:28px;border-bottom:1px solid var(--line)}
.ck-item{display:flex;align-items:center;gap:30px;height:132px;border-bottom:1px solid var(--line)}
.ck-item i{width:44px;height:44px;border-radius:50%;border:2px solid var(--line);position:relative;
  animation:ckRing 9s ease infinite;animation-delay:calc(var(--d) * 1.1s)}
.ck-item i:before{content:"";position:absolute;left:13px;top:12px;width:8px;height:14px;
  border:4px solid var(--accent);border-top:0;border-left:0;transform:rotate(42deg) scale(0);
  animation:ckTick 9s ease infinite;animation-delay:calc(var(--d) * 1.1s + .2s)}
.ck-item span{font-size:46px;font-weight:700;animation:ckTxt 9s ease infinite;animation-delay:calc(var(--d) * 1.1s)}
@keyframes ckRing{0%{border-color:var(--line);background:transparent}12%,86%{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,transparent)}100%{border-color:var(--line);background:transparent}}
@keyframes ckTick{0%{transform:rotate(42deg) scale(0)}14%,100%{transform:rotate(42deg) scale(1)}}
@keyframes ckTxt{0%{color:var(--ink)}14%,86%{color:var(--mute)}100%{color:var(--ink)}}
`
  },
  {
    slug: 'tag-callout',
    name: '标签浮出',
    cn: '标签浮出',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '画面里有个细节要指。拉一条细线，挂一个小标签出来，别用大段说明压住画面。',
    html: `
<div class="tc2-scene">
  <div class="tc2-img"></div>
  <div class="tc2-line"></div>
  <div class="tc2-tag"><b>这里</b><span>3 秒内给结论</span></div>
</div>`,
    css: `
.tc2-scene{position:absolute;inset:0}
.tc2-img{position:absolute;left:170px;top:170px;width:930px;height:740px;border-radius:24px;
  background:linear-gradient(150deg,#26314F,#54679B)}
.tc2-line{position:absolute;left:860px;top:430px;width:240px;height:2px;background:var(--accent);
  transform-origin:left;transform:scaleX(0);animation:tc2Line 8s ease infinite}
.tc2-tag{position:absolute;left:1120px;top:350px;width:600px;padding:32px 40px;border-radius:18px;
  background:var(--card);border:1px solid var(--accent);opacity:0;
  animation:tc2Tag 8s cubic-bezier(.3,.9,.2,1) infinite}
.tc2-tag b{display:block;font-size:28px;color:var(--accent);letter-spacing:.1em}
.tc2-tag span{display:block;font-size:44px;font-weight:800;margin-top:10px;line-height:1.35}
@keyframes tc2Line{0%,12%{transform:scaleX(0)}26%,86%{transform:scaleX(1)}100%{transform:scaleX(0)}}
@keyframes tc2Tag{0%,24%{opacity:0;transform:translateX(-24px)}36%,86%{opacity:1;transform:none}100%{opacity:0}}
`
  },
  {
    slug: 'typewriter',
    name: '逐字打出',
    cn: '逐字打出',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '最稳的文字出场。一个字一个字敲出来，配一个闪的竖线，观众只能跟着读。',
    html: `
<div class="tw-scene">
  <div class="tw-line"><span id="twText"></span><i class="tw-caret"></i></div>
  <div class="tw-sub">慢一点，反而被读完</div>
</div>`,
    css: `
.tw-scene{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:26px;padding:0 200px}
.tw-line{font-size:108px;font-weight:900;letter-spacing:-.02em;min-height:130px}
.tw-caret{display:inline-block;width:6px;height:96px;background:var(--accent);
  vertical-align:-10px;margin-left:6px;animation:twBlink .8s steps(1) infinite}
.tw-sub{font-size:26px;letter-spacing:.22em;color:var(--mute)}
@keyframes twBlink{0%,49%{opacity:1}50%,100%{opacity:0}}
`,
    js: `
const s='这句话，一个字一个字来';
const el=document.getElementById('twText');
let n=8;
el.textContent=s.slice(0,n);
setInterval(()=>{ n=n>=s.length?0:n+1; el.textContent=s.slice(0,n); },140);
`
  },
  {
    slug: 'mask-others',
    name: '其余打码',
    cn: '其余打码',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '信息太多又不能不出现。把不重要的糊成马赛克，只留关键那几个词清楚。',
    html: `
<div class="mo-scene">
  <p class="mo-p">
    <span>我们复盘了上一轮的全部内容，把每个镜头都过了一遍，也做了对照，</span>
    <span class="clear">发现问题不在画面，而在结构安排。</span>
    <span class="clear2">结论只有一条：先定那一句话。</span>
    <span>剩下的细节都可以后面再补，不影响这一版能不能成。</span>
  </p>
  <div class="mo-note">糊掉的不是没内容，是不重要</div>
</div>`,
    css: `
.mo-scene{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 190px;gap:44px}
.mo-p{font-size:48px;line-height:1.75;font-weight:700;margin:0}
.mo-p span{display:block;color:color-mix(in srgb,var(--ink) 34%,transparent);filter:blur(5px)}
.mo-p .clear,.mo-p .clear2{color:var(--ink);filter:none;position:relative;z-index:2;
  animation:moLit 9s ease infinite}
.mo-p .clear2{color:var(--accent);animation-delay:.4s}
.mo-note{font-size:24px;letter-spacing:.2em;color:var(--mute)}
@keyframes moLit{0%{opacity:.45}16%,88%{opacity:1}100%{opacity:.45}}
`
  },
  {
    slug: 'bilingual-align',
    name: '双语对齐',
    cn: '双语对齐',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '中英两句同时出现，用一条细线连起来。两边一起亮，观众自然对照着读。',
    html: `
<div class="bi-scene">
  <div class="bi-row" style="--d:0"><p>先给结论</p><span>Lead with the point</span></div>
  <div class="bi-row" style="--d:1"><p>一屏一件事</p><span>One idea per screen</span></div>
  <div class="bi-row" style="--d:2"><p>结尾给动作</p><span>End with an action</span></div>
</div>`,
    css: `
.bi-scene{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:24px;padding:0 210px}
.bi-row{display:grid;grid-template-columns:1fr 90px 1fr;align-items:center;padding:20px 0;
  border-bottom:1px solid var(--line);opacity:.3;animation:biLit 9s ease infinite;animation-delay:calc(var(--d) * .8s)}
.bi-row p{margin:0;font-size:56px;font-weight:900;letter-spacing:-.01em;grid-row:1}
.bi-row span{font-size:30px;color:var(--mute);letter-spacing:.02em;grid-row:1}
.bi-row:after{content:"";grid-column:2;grid-row:1;justify-self:center;width:2px;height:56px;background:var(--accent);opacity:.5}
.bi-row p{grid-column:1;text-align:right}
.bi-row span{grid-column:3}
@keyframes biLit{0%{opacity:.3}12%,60%{opacity:1}80%,100%{opacity:.3}}
`
  },
  {
    slug: 'subtitle-follow',
    name: '字幕跟读',
    cn: '字幕跟读',
    ep: 'EP.05',
    cat: 'text',
    catCn: '文字与标题',
    desc: '口播字幕不是越早越好。让它跟着声音亮、亮过的字留一点余温，跟读感就出来了。',
    html: `
<div class="sf2-scene">
  <div class="sf2-stage"></div>
  <div class="sf2-sub">
    <span class="sf2-done">这一屏</span><span class="sf2-now">只说一句话</span>
  </div>
  <div class="sf2-bar"><i></i></div>
</div>`,
    css: `
.sf2-scene{position:absolute;inset:0}
.sf2-stage{position:absolute;inset:80px 120px 320px;border-radius:26px;
  background:linear-gradient(160deg,#1B2436,#2C3A5E)}
.sf2-sub{position:absolute;left:120px;right:120px;bottom:220px;text-align:center;font-size:64px;
  font-weight:900;letter-spacing:.01em;display:flex;justify-content:center;gap:16px}
.sf2-done{color:color-mix(in srgb,var(--ink) 42%,transparent)}
.sf2-now{color:var(--ink);position:relative}
.sf2-now:after{content:"";position:absolute;left:-4px;right:-4px;bottom:-10px;height:8px;border-radius:4px;
  background:var(--accent);transform-origin:left;animation:sf2Read 8s linear infinite}
.sf2-bar{position:absolute;left:120px;right:120px;bottom:150px;height:4px;border-radius:2px;
  background:color-mix(in srgb,var(--ink) 12%,transparent);overflow:hidden}
.sf2-bar i{display:block;height:100%;background:var(--accent);width:0;animation:sf2Prog 8s linear infinite}
@keyframes sf2Read{0%{transform:scaleX(0)}70%,100%{transform:scaleX(1)}}
@keyframes sf2Prog{0%{width:0}70%,100%{width:100%}}
`
  }
];
