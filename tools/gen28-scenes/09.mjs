// EP.04 语义与结构 · 后 12 张
export default [
  {
    slug: 'many-in-one',
    name: '多面一体',
    cn: '多面一体',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '六件事看着各说各的。让它们转成一圈、最后收进一个核心，观众才看到原来是同一件事的六面。',
    html: `
<div class="mi2-scene">
  <div class="mi2-dome"></div>
  <div class="mi2-ring"></div>
  <div class="mi2-ticks"></div>
  <div class="mi2-lab l0">0°</div>
  <div class="mi2-lab l45">45°</div>
  <div class="mi2-lab l90">90°</div>
  <div class="mi2-carousel">
    <div class="mi2-face" style="--i:0"><span class="mi2-idx">01 / TOPIC</span><b>选题</b><s>一句话先说结论，再展开为什么</s><span class="mi2-mock"></span><em>面 01 · 切入点</em><span class="mi2-bar"></span></div>
    <div class="mi2-face" style="--i:1"><span class="mi2-idx">02 / STRUCT</span><b>结构</b><s>三条主干立起来，别让观众自己找路</s><span class="mi2-mock"></span><em>面 02 · 骨架</em><span class="mi2-bar"></span></div>
    <div class="mi2-face" style="--i:2"><span class="mi2-idx">03 / VISUAL</span><b>画面</b><s>每讲一句配一张图，抽象的都变成看得见</s><span class="mi2-mock"></span><em>面 03 · 证据</em><span class="mi2-bar"></span></div>
    <div class="mi2-face" style="--i:3"><span class="mi2-idx">04 / BEAT</span><b>节奏</b><s>八拍一换，留白比堆满更有劲</s><span class="mi2-mock"></span><em>面 04 · 呼吸</em><span class="mi2-bar"></span></div>
    <div class="mi2-face" style="--i:4"><span class="mi2-idx">05 / AUDIO</span><b>声音</b><s>低频垫住底噪，人声永远在最前面</s><span class="mi2-mock"></span><em>面 05 · 声场</em><span class="mi2-bar"></span></div>
    <div class="mi2-face" style="--i:5"><span class="mi2-idx">06 / OUTRO</span><b>收尾</b><s>最后一句留钩子，让人有下一条可看</s><span class="mi2-mock"></span><em>面 06 · 落点</em><span class="mi2-bar"></span></div>
  </div>
  <div class="mi2-counter"><b>06</b><span>面 / 一圈</span></div>
  <div class="mi2-dial"><i></i><span>BEAT</span></div>
  <div class="mi2-cap">六个面转成一圈，<b>其实是同一件事</b></div>
</div>`,
    css: `
.mi2-scene{position:absolute;inset:0;overflow:hidden;perspective:1800px}
.mi2-dome{position:absolute;left:50%;top:44%;width:1600px;height:1000px;transform:translate(-50%,-50%);
  background:radial-gradient(ellipse at 50% 58%,color-mix(in srgb,var(--accent2) 30%,transparent),color-mix(in srgb,var(--accent) 12%,transparent) 44%,transparent 70%);
  filter:blur(6px)}
.mi2-ring{position:absolute;left:430px;top:762px;width:1060px;height:200px;
  background:conic-gradient(from 200deg,var(--accent),color-mix(in srgb,var(--accent) 45%,var(--accent2)),var(--accent2),var(--accent));
  -webkit-mask:radial-gradient(ellipse at center,transparent 61%,#000 63%,#000 68%,transparent 70%);
  mask:radial-gradient(ellipse at center,transparent 61%,#000 63%,#000 68%,transparent 70%);
  filter:drop-shadow(0 0 30px var(--glow)) drop-shadow(0 -10px 40px color-mix(in srgb,var(--accent2) 45%,transparent))}
.mi2-ticks{position:absolute;left:406px;top:748px;width:1108px;height:228px;border-radius:50%;
  border:1px dashed rgba(140,220,255,.26)}
.mi2-lab{position:absolute;font-size:12px;letter-spacing:.18em;color:rgba(150,210,255,.55)}
.l0{left:938px;top:730px}
.l45{left:1396px;top:840px}
.l90{left:946px;top:962px}
.mi2-carousel{position:absolute;left:960px;top:590px;width:0;height:0;
  transform-style:preserve-3d;animation:mi2Sway 16s ease-in-out infinite}
.mi2-face{position:absolute;left:-170px;top:-240px;width:340px;height:480px;border-radius:22px;padding:26px;
  display:flex;flex-direction:column;gap:10px;
  background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 28%,rgba(10,20,44,.9)),rgba(8,16,38,.92));
  border:1px solid rgba(110,215,255,.32);
  box-shadow:0 44px 90px -44px rgba(0,0,0,.92),inset 0 1px 0 rgba(200,240,255,.22);
  transform:rotateY(calc(var(--i) * 60deg)) translateZ(340px);backface-visibility:hidden}
.mi2-idx{font-size:13px;letter-spacing:.22em;color:var(--accent)}
.mi2-face b{font-size:42px;font-weight:900;letter-spacing:.02em;line-height:1.1;margin-top:4px}
.mi2-face s{text-decoration:none;font-size:17px;line-height:1.55;color:var(--mute)}
.mi2-face em{font-style:normal;margin-top:auto;font-size:12px;letter-spacing:.2em;color:rgba(150,210,255,.62)}
.mi2-mock{display:block;flex:1;margin:6px 0 4px;border-radius:12px;border:1px solid rgba(110,215,255,.14);background-color:rgba(10,24,52,.45);background-image:repeating-linear-gradient(180deg,rgba(150,225,255,.20) 0 5px,transparent 5px 26px),repeating-linear-gradient(180deg,rgba(255,110,220,.14) 0 3px,transparent 3px 44px);background-size:100% 100%,62% 100%;background-repeat:no-repeat,no-repeat}
.mi2-bar{display:block;height:34px;border-radius:8px;
  background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 75%,transparent),color-mix(in srgb,var(--accent2) 60%,transparent));
  -webkit-mask:repeating-linear-gradient(90deg,#000 0 6px,transparent 6px 12px);
  mask:repeating-linear-gradient(90deg,#000 0 6px,transparent 6px 12px);opacity:.75}
.mi2-counter{position:absolute;left:120px;top:172px}
.mi2-counter b{display:block;font-size:100px;font-weight:900;line-height:.92;letter-spacing:-.02em;
  background:linear-gradient(120deg,color-mix(in srgb,var(--accent) 70%,#fff),var(--accent) 52%,var(--accent2));
  -webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 0 26px rgba(70,200,255,.45))}
.mi2-counter span{font-size:15px;letter-spacing:.24em;color:var(--mute)}
.mi2-dial{position:absolute;right:122px;top:166px;width:104px;height:104px;border-radius:50%;
  border:1px solid rgba(120,220,255,.38);display:grid;place-items:center;
  font-size:11px;letter-spacing:.2em;color:rgba(170,215,255,.7)}
.mi2-dial i{position:absolute;left:50%;top:50%;width:2px;height:36px;margin-left:-1px;margin-top:-36px;
  background:linear-gradient(180deg,var(--accent2),rgba(255,79,216,0));
  transform-origin:bottom center;animation:mi2Needle 4s linear infinite}
.mi2-dial:after{content:"";position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;
  border-radius:50%;background:var(--accent);box-shadow:0 0 14px var(--glow)}
.mi2-cap{position:absolute;left:0;right:0;top:96px;text-align:center;
  font-size:24px;letter-spacing:.18em;color:var(--mute)}
.mi2-cap b{color:var(--ink);font-weight:800}
@keyframes mi2Sway{0%,100%{transform:rotateY(-17deg)}50%{transform:rotateY(17deg)}}
@keyframes mi2Ticks{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes mi2Needle{from{transform:rotate(0)}to{transform:rotate(360deg)}}
`
  },
  {
    slug: 'risk-forecast',
    name: '风险预判',
    cn: '风险预判',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '别等翻车才解释。先往前指一段，把三个会出问题的地方提前标出来，观众会觉得你想过了。',
    html: `
<div class="rf-scene">
  <div class="rf-head"><span class="kicker">RISK</span><h3>先说会翻的地方</h3></div>
  <svg class="rf-path" viewBox="0 0 1300 360" preserveAspectRatio="none">
    <path d="M40 300 C300 300 420 200 660 200 C880 200 980 300 1260 300"></path>
  </svg>
  <div class="rf-mark" style="left:420px;top:640px;--d:0"><b>01</b><span>选题太宽</span></div>
  <div class="rf-mark" style="left:780px;top:560px;--d:1"><b>02</b><span>开头太慢</span></div>
  <div class="rf-mark" style="left:1090px;top:620px;--d:2"><b>03</b><span>结尾没落点</span></div>
  <div class="rf-cap">提前标出来，就是预判</div>
</div>`,
    css: `
.rf-scene{position:absolute;inset:0;padding:100px 160px}
.rf-head h3{font-size:52px;font-weight:800;margin-top:12px}
.rf-path{position:absolute;left:120px;top:470px;width:1400px;height:320px}
.rf-path path{fill:none;stroke:var(--line);stroke-width:3;stroke-dasharray:14 12}
.rf-mark{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:8px;
  opacity:0;animation:rfIn 9s ease infinite;animation-delay:calc(var(--d) * 1.1s)}
.rf-mark b{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-size:24px;
  background:var(--deep);border:2px solid var(--accent);color:var(--accent);box-shadow:0 0 30px var(--glow)}
.rf-mark span{font-size:24px;white-space:nowrap;color:var(--ink);background:color-mix(in srgb,var(--deep) 82%,transparent);
  padding:8px 16px;border-radius:10px;border:1px solid var(--line)}
.rf-cap{position:absolute;left:160px;bottom:150px;font-size:26px;color:var(--mute);letter-spacing:.14em}
@keyframes rfIn{0%{opacity:0;transform:translate(-50%,-50%) scale(.7)}12%,84%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0}}
`
  },
  {
    slug: 'abstract-to-real',
    name: '转虚为实',
    cn: '转虚为实',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '先给一个虚框、一个问号，再把它填成真卡片。抽象概念落到实物上，观众才真的懂。',
    html: `
<div class="ar-scene">
  <div class="ar-ghost"><span>?</span><p>模糊的概念</p></div>
  <div class="ar-real">
    <span class="kicker">落地</span>
    <b>一张能点的卡</b>
    <p>有标题、有数据、有下一步</p>
    <i class="ar-btn">去看示例</i>
  </div>
</div>`,
    css: `
.ar-scene{position:absolute;inset:0;display:grid;place-items:center}
.ar-ghost{position:absolute;width:820px;height:470px;border-radius:30px;border:3px dashed var(--line);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;
  animation:arGhost 10s ease infinite}
.ar-ghost span{font-size:150px;font-weight:900;color:color-mix(in srgb,var(--ink) 20%,transparent);line-height:1}
.ar-ghost p{font-size:24px;letter-spacing:.22em;color:var(--mute)}
.ar-real{position:absolute;width:820px;height:470px;border-radius:30px;padding:64px 70px;
  background:linear-gradient(150deg,#2B2233,#4A3A55);border:1px solid rgba(255,255,255,.14);
  display:flex;flex-direction:column;justify-content:center;gap:14px;color:#F2EEF6;
  box-shadow:0 90px 180px -70px rgba(0,0,0,.9);animation:arReal 10s cubic-bezier(.3,.9,.2,1) infinite}
.ar-real b{font-size:66px;font-weight:900;letter-spacing:-.02em}
.ar-real p{font-size:26px;opacity:.7}
.ar-btn{align-self:flex-start;margin-top:18px;padding:16px 30px;border-radius:999px;background:var(--accent);
  color:#151007;font-size:22px;font-weight:800;font-style:normal}
@keyframes arGhost{0%,8%{opacity:1;transform:none}40%,100%{opacity:0;transform:scale(1.04)}}
@keyframes arReal{0%,26%{opacity:0;clip-path:inset(0 100% 0 0)}44%,88%{opacity:1;clip-path:inset(0 0 0 0)}100%{opacity:0}}
`
  },
  {
    slug: 'row-by-row-compare',
    name: '逐条对标',
    cn: '逐条对标',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '左右两栏一比，别整段比。一行一行亮起来，一条一条对上，差异才看得清。',
    html: `
<div class="rc-scene">
  <div class="rc-head"><b>我们的</b><b class="r">他们的</b></div>
  <div class="rc-row" style="--d:0"><span>3 秒给结论</span><i class="ok">✓</i><span class="dim">先铺垫 20 秒</span></div>
  <div class="rc-row" style="--d:1"><span>一页一个点</span><i class="ok">✓</i><span class="dim">一页四个点</span></div>
  <div class="rc-row" style="--d:2"><span>结尾给动作</span><i class="ok">✓</i><span class="dim">结尾喊关注</span></div>
  <div class="rc-row" style="--d:3"><span>数据标来源</span><i class="bad">✕</i><span class="dim">数据不标</span></div>
</div>`,
    css: `
.rc-scene{position:absolute;inset:0;padding:130px 190px}
.rc-head{display:flex;justify-content:space-between;padding:0 0 26px;border-bottom:1px solid var(--line)}
.rc-head b{font-size:26px;letter-spacing:.18em;color:var(--mute)}
.rc-head b:first-child{color:var(--accent)}
.rc-row{display:grid;grid-template-columns:1fr 80px 1fr;align-items:center;height:150px;
  border-bottom:1px solid var(--line);opacity:.25;
  animation:rcHi 8s ease infinite;animation-delay:calc(var(--d) * .9s)}
.rc-row span{font-size:36px;font-weight:700}
.rc-row span.dim{color:var(--mute);font-weight:500}
.rc-row i{font-size:34px;font-style:normal;text-align:center;font-weight:900}
.rc-row .ok{color:var(--accent)}
.rc-row .bad{color:#E2564A}
@keyframes rcHi{0%{opacity:.25;background:transparent}10%,58%{opacity:1;background:color-mix(in srgb,var(--accent) 8%,transparent)}70%,100%{opacity:.25}}
`
  },
  {
    slug: 'choose-best',
    name: '方案择优',
    cn: '方案择优',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '三个方案都摆出来，各自打分，最后把分最高的那个顶上来。选，要看得见过程。',
    html: `
<div class="cb2-scene">
  <div class="cb2-card a"><span>A 方案</span><div class="cb2-bar"><i style="--w:56%"></i></div><b>56</b></div>
  <div class="cb2-card b"><span>B 方案</span><div class="cb2-bar"><i style="--w:88%"></i></div><b>88</b></div>
  <div class="cb2-card c"><span>C 方案</span><div class="cb2-bar"><i style="--w:41%"></i></div><b>41</b></div>
  <div class="cb2-badge">选这个</div>
</div>`,
    css: `
.cb2-scene{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:50px}
.cb2-card{width:400px;height:420px;border-radius:26px;background:var(--card);border:1px solid var(--line);
  padding:44px 40px;display:flex;flex-direction:column;gap:26px}
.cb2-card span{font-size:28px;letter-spacing:.1em;color:var(--mute)}
.cb2-card b{font-size:78px;font-weight:900;color:var(--ink);line-height:1}
.cb2-bar{height:14px;border-radius:999px;background:color-mix(in srgb,var(--ink) 10%,transparent);overflow:hidden}
.cb2-bar i{display:block;height:100%;border-radius:999px;background:var(--accent);width:0;
  animation:cb2Fill 9s cubic-bezier(.3,.9,.2,1) infinite}
.cb2-card.b{border-color:var(--accent);animation:cb2Win 9s cubic-bezier(.3,.9,.2,1) infinite;
  box-shadow:0 70px 150px -60px var(--glow)}
.cb2-card.b b{color:var(--accent)}
.cb2-badge{position:absolute;top:250px;padding:14px 30px;border-radius:999px;background:var(--accent);
  color:#151007;font-size:22px;font-weight:900;letter-spacing:.1em;
  animation:cb2Badge 9s cubic-bezier(.3,.9,.2,1) infinite;opacity:0}
@keyframes cb2Fill{0%{width:0}30%,86%{width:var(--w)}100%{width:0}}
@keyframes cb2Win{0%,28%{transform:none}44%,86%{transform:translateY(-26px) scale(1.05)}100%{transform:none}}
@keyframes cb2Badge{0%,30%{opacity:0;transform:translateY(16px)}44%,86%{opacity:1;transform:none}100%{opacity:0}}
`
  },
  {
    slug: 'process-sim',
    name: '过程推演',
    cn: '过程推演',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '四步流程别只列清单。让一个点从这头走到那头，每走一步，那一步就亮，过程就演出来了。',
    html: `
<div class="ps-scene">
  <div class="ps-line"></div>
  <div class="ps-dot"></div>
  <div class="ps-step" style="--i:0"><b>01</b><span>选题</span></div>
  <div class="ps-step" style="--i:1"><b>02</b><span>写稿</span></div>
  <div class="ps-step" style="--i:2"><b>03</b><span>配画面</span></div>
  <div class="ps-step" style="--i:3"><b>04</b><span>配音导出</span></div>
</div>`,
    css: `
.ps-scene{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:0}
.ps-line{position:absolute;left:170px;right:170px;top:50%;height:2px;background:var(--line)}
.ps-dot{position:absolute;top:50%;width:22px;height:22px;margin-top:-11px;border-radius:50%;
  background:var(--accent);box-shadow:0 0 30px var(--glow);animation:psMove 10s cubic-bezier(.4,0,.3,1) infinite}
.ps-step{position:relative;z-index:2;width:390px;height:330px;border-radius:24px;background:var(--card);
  border:1px solid var(--line);display:flex;flex-direction:column;justify-content:center;gap:12px;
  padding:0 40px;margin:0 34px;animation:psLit 10s ease infinite;animation-delay:calc(var(--i) * 1.55s)}
.ps-step b{font-size:40px;line-height:1.1;font-weight:900;color:var(--mute);line-height:1;transition:none}
.ps-step span{font-size:30px;font-weight:700}
@keyframes psMove{0%{left:220px}22%,24%{left:600px}47%,49%{left:1020px}72%,74%{left:1440px}96%,100%{left:1700px;opacity:0}}
@keyframes psLit{0%{border-color:var(--line);transform:none}6%,16%{border-color:var(--accent);transform:translateY(-10px)}
  40%,86%{border-color:color-mix(in srgb,var(--accent) 35%,var(--line));transform:none}100%{border-color:var(--line)}}
`
  },
  {
    slug: 'extract-key',
    name: '关键提炼',
    cn: '关键提炼',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '一大段话，听众抓不住重点。让关键那句从文字里浮出来、放大、居中，剩下的自然退后。',
    html: `
<div class="ek-scene">
  <div class="ek-body">
    <p>做动效之前，先想清楚这一屏到底要让观众记住哪一句话。大部分镜头都可以删，</p>
    <p class="ek-key">只留一个动作，一个信息。</p>
    <p>剩下的都只是陪衬，别让它们抢戏。</p>
  </div>
  <div class="ek-focus"><span>这一屏只要一句</span><b>只留一个动作<br>一个信息</b></div>
</div>`,
    css: `
.ek-scene{position:absolute;inset:0;display:grid;place-items:center}
.ek-body{width:1180px;font-size:38px;line-height:1.75;color:var(--mute);letter-spacing:.02em;
  animation:ekDim 10s ease infinite}
.ek-body p{margin:0 0 10px}
.ek-key{color:var(--ink);font-weight:800;position:relative}
.ek-focus{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.9);
  padding:46px 64px;border-radius:26px;background:var(--deep);
  border:1px solid color-mix(in srgb,var(--accent) 45%,transparent);
  box-shadow:0 0 0 30px color-mix(in srgb,var(--deep) 70%,transparent),0 80px 160px -60px var(--glow);
  opacity:0;animation:ekFocus 10s cubic-bezier(.3,.9,.2,1) infinite}
.ek-focus span{font-size:21px;letter-spacing:.24em;color:var(--accent)}
.ek-focus b{display:block;font-size:72px;font-weight:900;line-height:1.2;margin-top:12px;letter-spacing:-.02em}
@keyframes ekDim{0%,18%{opacity:1;filter:none}34%,86%{opacity:.28;filter:blur(1.5px)}100%{opacity:1;filter:none}}
@keyframes ekFocus{0%,24%{opacity:0;transform:translate(-50%,-50%) scale(.86)}40%,86%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0}}
`
  },
  {
    slug: 'summarize',
    name: '归纳总结',
    cn: '归纳总结',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '讲了十二条，观众只记得三条。让十二条收成三行，收的过程就是总结。',
    html: `
<div class="sm-scene">
  <div class="sm-many" id="smMany"></div>
  <div class="sm-few">
    <div><b>01</b>先给结论</div>
    <div><b>02</b>一屏一件事</div>
    <div><b>03</b>结尾给动作</div>
  </div>
</div>`,
    css: `
.sm-scene{position:absolute;inset:0;display:grid;place-items:center}
.sm-many{position:absolute;display:grid;grid-template-columns:repeat(3,360px);gap:18px;
  animation:smCollapse 10s cubic-bezier(.5,0,.3,1) infinite}
.sm-many i{height:64px;border-radius:12px;background:var(--card);border:1px solid var(--line);display:block}
.sm-few{position:absolute;display:flex;flex-direction:column;gap:26px;opacity:0;
  animation:smFew 10s cubic-bezier(.3,.9,.2,1) infinite}
.sm-few div{font-size:56px;font-weight:800;letter-spacing:-.01em;display:flex;align-items:baseline;gap:22px;
  padding:22px 34px;border-radius:18px;background:var(--card);border:1px solid var(--line)}
.sm-few b{font-size:30px;color:var(--accent);font-weight:900}
@keyframes smCollapse{0%,20%{opacity:1;transform:none;filter:none}40%,100%{opacity:0;transform:scale(.35);filter:blur(4px)}}
@keyframes smFew{0%,36%{opacity:0;transform:translateY(30px)}48%,92%{opacity:1;transform:none}100%{opacity:0}}
`,
    js: `
const m=document.getElementById('smMany');let s='';
for(let i=0;i<12;i++) s+='<i></i>';m.innerHTML=s;
`
  },
  {
    slug: 'paradigm-shift',
    name: '范式迁移',
    cn: '范式迁移',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '旧方法不是错，是不够。让旧框架滑出去、新框架滑进来，再用箭头标清谁换成了谁。',
    html: `
<div class="pd-scene">
  <div class="pd-old"><span>旧范式</span><b>先做完整片<br>再改</b></div>
  <div class="pd-new"><span>新范式</span><b>先做 10 秒<br>验证再扩</b></div>
  <svg class="pd-arrows" viewBox="0 0 1200 200">
    <path d="M20 60 C300 60 380 140 600 140"></path>
    <path d="M20 140 C300 140 380 60 600 60"></path>
  </svg>
</div>`,
    css: `
.pd-scene{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:120px}
.pd-old,.pd-new{width:520px;height:440px;border-radius:28px;padding:56px 54px;display:flex;flex-direction:column;
  justify-content:center;gap:16px}
.pd-old{background:var(--card);border:1px solid var(--line);color:var(--mute);
  animation:pdOut 10s cubic-bezier(.4,0,.3,1) infinite}
.pd-new{background:linear-gradient(150deg,#3A2517,var(--accent));color:#14100a;border:1px solid transparent;
  animation:pdIn 10s cubic-bezier(.4,0,.3,1) infinite}
.pd-old span,.pd-new span{font-size:21px;letter-spacing:.24em;opacity:.7}
.pd-old b,.pd-new b{font-size:56px;font-weight:900;line-height:1.24;letter-spacing:-.02em}
.pd-arrows{position:absolute;bottom:110px;width:1200px;height:200px;opacity:0;
  animation:pdArrow 10s ease infinite}
.pd-arrows path{fill:none;stroke:var(--accent);stroke-width:2;stroke-dasharray:6 8}
@keyframes pdOut{0%,20%{transform:none;opacity:1}44%,86%{transform:translateX(-160px) scale(.92);opacity:.35}100%{transform:none;opacity:1}}
@keyframes pdIn{0%,26%{transform:translateX(200px) scale(.92);opacity:0}48%,86%{transform:none;opacity:1}100%{opacity:0}}
@keyframes pdArrow{0%,44%{opacity:0}56%,86%{opacity:1}100%{opacity:0}}
`
  },
  {
    slug: 'chain-links',
    name: '环环相扣',
    cn: '环环相扣',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '五步是一条链，缺一环就断。让点一圈圈亮过去，最后合上，链子才成立。',
    html: `
<div class="cl-scene">
  <svg class="cl-ring" viewBox="0 0 900 900">
    <circle cx="450" cy="450" r="330"></circle>
  </svg>
  <div class="cl-node" style="--a:-90;--d:0"><b>选题</b></div>
  <div class="cl-node" style="--a:-18;--d:1"><b>结构</b></div>
  <div class="cl-node" style="--a:54;--d:2"><b>画面</b></div>
  <div class="cl-node" style="--a:126;--d:3"><b>声音</b></div>
  <div class="cl-node" style="--a:198;--d:4"><b>发布</b></div>
  <div class="cl-core">少一环<br><span>整条就断</span></div>
</div>`,
    css: `
.cl-scene{position:absolute;inset:0;display:grid;place-items:center}
.cl-ring{position:absolute;width:900px;height:900px}
.cl-ring circle{fill:none;stroke:var(--line);stroke-width:2;stroke-dasharray:10 12}
.cl-node{position:absolute;width:170px;height:170px;margin:-85px;border-radius:50%;
  display:grid;place-items:center;background:var(--card);border:1px solid var(--line);
  left:calc(50% + cos(var(--a) * 1deg) * 330px);top:calc(50% + sin(var(--a) * 1deg) * 330px);
  animation:clLight 10s ease infinite;animation-delay:calc(var(--d) * 1.1s)}
.cl-node b{font-size:29px;font-weight:800;letter-spacing:.06em}
.cl-core{position:absolute;text-align:center;font-size:54px;font-weight:900;line-height:1.3;letter-spacing:-.01em}
.cl-core span{font-size:26px;font-weight:500;color:var(--mute);letter-spacing:.18em}
@keyframes clLight{0%{border-color:var(--line);box-shadow:none;transform:scale(1)}
  10%,60%{border-color:var(--accent);box-shadow:0 0 60px var(--glow);transform:scale(1.06)}
  80%,100%{border-color:var(--line);box-shadow:none;transform:scale(1)}}
`
  },
  {
    slug: 'archive-reuse',
    name: '存档复用',
    cn: '存档复用',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '这次做的东西别丢。飞进档案格收好，下次拉出来复制两份，复用比重做省一半。',
    html: `
<div class="au-scene">
  <div class="au-shelf"><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <div class="au-card">模板</div>
  <div class="au-mini m1">模板</div>
  <div class="au-mini m2">模板</div>
  <div class="au-cap">存一次，用很多次</div>
</div>`,
    css: `
.au-scene{position:absolute;inset:0}
.au-shelf{position:absolute;left:170px;top:240px;width:520px;height:600px;
  display:grid;grid-template-columns:1fr 1fr;gap:16px}
.au-shelf i{border-radius:14px;background:color-mix(in srgb,var(--ink) 6%,transparent);border:1px solid var(--line)}
.au-card{position:absolute;left:980px;top:350px;width:560px;height:340px;border-radius:22px;
  background:linear-gradient(150deg,#3A2517,var(--accent));color:#14100a;display:grid;place-items:center;
  font-size:44px;font-weight:900;transform-origin:top left;box-shadow:0 50px 110px -40px var(--glow);
  animation:auStore 11s cubic-bezier(.4,0,.3,1) infinite}
.au-mini{position:absolute;width:236px;height:170px;border-radius:14px;color:#14100a;display:grid;place-items:center;
  font-size:28px;font-weight:900;background:linear-gradient(150deg,#3A2517,var(--accent));opacity:0}
.m1{left:180px;top:250px;animation:auMini1 11s cubic-bezier(.3,.9,.2,1) infinite}
.m2{left:432px;top:250px;animation:auMini2 11s cubic-bezier(.3,.9,.2,1) infinite}
.au-cap{position:absolute;left:980px;bottom:150px;font-size:24px;color:var(--mute);letter-spacing:.16em}
@keyframes auStore{
  0%,28%{transform:none;opacity:1}
  46%{transform:translate(-810px,-100px) scale(.42);opacity:.9}
  56%,100%{transform:translate(-810px,-100px) scale(.42);opacity:0}
}
@keyframes auMini1{0%,40%{opacity:0}52%,94%{opacity:1}100%{opacity:0}}
@keyframes auMini2{0%,56%{opacity:0;transform:scale(.8)}68%,94%{opacity:1;transform:none}100%{opacity:0}}
`
  },
  {
    slug: 'simplify',
    name: '化繁为简',
    cn: '化繁为简',
    ep: 'EP.04',
    cat: 'semantic',
    catCn: '语义与结构',
    desc: '一屏塞了九十六个点，谁都不想看。把它们收成一条线、一句话，复杂才算被处理过。',
    html: `
<div class="sf-scene">
  <div class="sf-dots" id="sfDots"></div>
  <div class="sf-result"><b>-92%</b><span>只留最关键的一条</span></div>
</div>`,
    css: `
.sf-scene{position:absolute;inset:0;display:grid;place-items:center}
.sf-dots{position:absolute;display:grid;grid-template-columns:repeat(16,44px);gap:14px;
  animation:sfSquash 10s cubic-bezier(.5,0,.3,1) infinite}
.sf-dots i{width:44px;height:44px;border-radius:50%;background:color-mix(in srgb,var(--ink) 26%,transparent)}
.sf-result{position:absolute;text-align:center;opacity:0;animation:sfRes 10s cubic-bezier(.3,.9,.2,1) infinite}
.sf-result b{display:block;font-size:190px;font-weight:900;color:var(--accent);line-height:1;letter-spacing:-.04em}
.sf-result span{font-size:30px;color:var(--mute);letter-spacing:.16em}
@keyframes sfSquash{0%,14%{opacity:1;transform:none;filter:none}
  46%{opacity:.7;transform:scaleY(.06);filter:blur(2px)}
  56%,100%{opacity:0;transform:scaleY(.02) scaleX(.4)}}
@keyframes sfRes{0%,50%{opacity:0;transform:translateY(24px)}62%,92%{opacity:1;transform:none}100%{opacity:0}}
`,
    js: `
const d=document.getElementById('sfDots');let s='';
for(let i=0;i<96;i++) s+='<i></i>';d.innerHTML=s;
`
  }
];




