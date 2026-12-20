/* 全局配色切换器 —— UI component library 通用 */
(function () {
  if (window.__paletteReady) return;
  window.__paletteReady = true;

  var PALETTES = [
    { k: 'yuan', n: '原色', a: '', b: '', h: 0, s: 1, reset: true },
    { k: 'neon', n: '霓虹青 · 品红', a: '#35E6FF', b: '#FF4FD8', h: 0, s: 1 },
    { k: 'shamo', n: '沙漠蓝 · 蔷薇粉', a: '#4C7C9B', b: '#F2A8C0', h: 14, s: .88 },
    { k: 'kongque', n: '孔雀蓝 · 浅驼', a: '#12708F', b: '#D9C3A5', h: 8, s: .95 },
    { k: 'xigua', n: '西瓜红 · 浅果绿', a: '#F1554C', b: '#A8D96B', h: -186, s: 1.05 },
    { k: 'songmo', n: '松墨绿 · 古铜金', a: '#3C5B49', b: '#B08A4A', h: 76, s: .8 },
    { k: 'yulin', n: '雨林蓝 · 樱花粉', a: '#1F6E8E', b: '#F7C6D6', h: 10, s: .9 },
    { k: 'zhusha', n: '朱砂红 · 天青蓝', a: '#C8102E', b: '#7EC8E3', h: -170, s: 1.08 },
    { k: 'zhenzhu', n: '真朱 · 薄花', a: '#E2452F', b: '#F3D3DE', h: -178, s: 1.02 },
    { k: 'ganlan', n: '橄榄绿 · 燕麦黄', a: '#6B7A3A', b: '#E6D3A3', h: 56, s: .85 },
    { k: 'dingxiang', n: '丁香紫 · 烟灰蓝', a: '#B9A6D9', b: '#7E8B9B', h: 72, s: .8 },
    { k: 'qinglan', n: '晴岚蓝 · 樱花粉', a: '#4A90C2', b: '#F7C6D6', h: 8, s: .95 },
    { k: 'niuyouguo', n: '牛油果绿 · 浅灰', a: '#9CBF3B', b: '#D9D9D9', h: 48, s: .92 },
    { k: 'jucheng', n: '橘橙 · 深灰绿', a: '#F07A1A', b: '#4A5A50', h: -160, s: 1.06 },
    { k: 'hermes', n: '爱马仕橙 · 深灰', a: '#F37021', b: '#6B6B6B', h: -157, s: 1.08 },
    { k: 'mizhi', n: '蜜汁黄 · 豆苗绿', a: '#F2C230', b: '#7FB069', h: -128, s: 1.04 },
    { k: 'tuoyan', n: '酡颜粉 · 碳素黑', a: '#E88C9A', b: '#2A2A2A', h: -196, s: .78 }
  ];

  var KEY = 'om-pal-global';

  function css() {
    return [
      '#om-pal{position:fixed;right:18px;bottom:18px;z-index:2147483000;font-family:"HarmonyOS Sans SC","PingFang SC","Microsoft YaHei",sans-serif;font-size:13px;color:#e8eef8}',
      '#om-pal .t{display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;cursor:pointer;',
      'background:rgba(10,14,24,.78);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(10px);',
      'box-shadow:0 8px 30px -12px rgba(0,0,0,.7);transition:.2s;user-select:none}',
      '#om-pal .t:hover{border-color:rgba(255,255,255,.4)}',
      '#om-pal .t i{width:9px;height:9px;border-radius:50%;display:inline-block}',
      '#om-pal .p{display:none;position:absolute;right:0;bottom:46px;width:max-content;max-width:min(560px,86vw);',
      'grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;padding:10px;border-radius:14px;',
      'background:rgba(8,12,20,.94);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(14px);',
      'box-shadow:0 24px 60px -20px rgba(0,0,0,.9);max-height:min(560px,74vh);overflow:auto}',
      '#om-pal.open .p{display:grid}',
      '#om-pal .i{display:flex;align-items:center;gap:7px;padding:7px 10px;border-radius:9px;cursor:pointer;',
      'color:rgba(232,238,248,.66);border:1px solid transparent;white-space:nowrap;transition:.16s}',
      '#om-pal .i:hover{color:#fff;background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.12)}',
      '#om-pal .i.on{color:#fff;background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.22)}',
      '#om-pal .i s{text-decoration:none;display:inline-flex;gap:2px}',
      '#om-pal .i s b{width:10px;height:10px;border-radius:50%;display:block}'
    ].join('');
  }

  function apply(p, save) {
    var b = document.body;
    if (!b) return;
    if (p.reset) {
      b.style.filter = '';
      b.style.setProperty('--accent', '');
      b.style.setProperty('--accent2', '');
    } else {
      b.style.filter = 'hue-rotate(' + p.h + 'deg) saturate(' + p.s + ')';
      b.style.setProperty('--accent', p.a);
      b.style.setProperty('--accent2', p.b);
      document.documentElement.style.setProperty('--accent', p.a);
      document.documentElement.style.setProperty('--accent2', p.b);
    }
    document.documentElement.setAttribute('data-pal', p.k);
    if (save) { try { localStorage.setItem(KEY, p.k); } catch (e) {} }
    var name = document.getElementById('om-pal-name');
    if (name) name.textContent = p.n;
    var dot1 = document.getElementById('om-pal-a'), dot2 = document.getElementById('om-pal-b');
    if (dot1) { dot1.style.background = p.a || '#888'; dot2.style.background = p.b || '#444'; }
    var items = document.querySelectorAll('#om-pal .i');
    for (var i = 0; i < items.length; i++) items[i].classList.toggle('on', items[i].getAttribute('data-k') === p.k);
  }

  function mount() {
    var st = document.createElement('style');
    st.textContent = css();
    document.head.appendChild(st);

    var root = document.createElement('div');
    root.id = 'om-pal';
    var first = PALETTES[1];
    var html = '<div class="t" id="om-pal-toggle"><i id="om-pal-a" style="background:' + first.a + '"></i>' +
      '<i id="om-pal-b" style="background:' + first.b + '"></i><span id="om-pal-name">' + first.n + '</span></div>' +
      '<div class="p">';
    for (var i = 0; i < PALETTES.length; i++) {
      var p = PALETTES[i];
      html += '<div class="i" data-k="' + p.k + '"><s>' +
        '<b style="background:' + (p.a || '#9aa4b2') + '"></b>' +
        '<b style="background:' + (p.b || '#3a4150') + '"></b></s>' + p.n + '</div>';
    }
    html += '</div>';
    root.innerHTML = html;
    (document.body || document.documentElement).appendChild(root);
    if (root.parentNode === document.body) { try { document.documentElement.appendChild(root); } catch (e) {} }

    root.querySelector('#om-pal-toggle').addEventListener('click', function (e) {
      e.stopPropagation();
      root.classList.toggle('open');
    });
    document.addEventListener('click', function (e) {
      if (!root.contains(e.target)) root.classList.remove('open');
    });
    var items = root.querySelectorAll('.i');
    for (var j = 0; j < items.length; j++) {
      (function (el) {
        el.addEventListener('click', function () {
          var k = el.getAttribute('data-k');
          var p = PALETTES.filter(function (x) { return x.k === k; })[0];
          apply(p, true);
          root.classList.remove('open');
        });
      })(items[j]);
    }

    var saved = null;
    try { saved = new URLSearchParams(location.search).get('pal') || localStorage.getItem(KEY); } catch (e) {}
    if (saved) {
      var sp = PALETTES.filter(function (x) { return x.k === saved; })[0];
      if (sp) apply(sp, false);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();



