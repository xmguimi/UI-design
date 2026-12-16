// 组件族 + 示例变体 型站点（11/21）补中文名与简介
// 用法: node tools/apply-desc-fv.mjs 11 21
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const LIB = path.join(ROOT, 'UI component library');
const FV = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'desc-fv.json'), 'utf8'));
const famKeys = Object.keys(FV.family).sort((a, b) => b.length - a.length);
const NOTES = {
  '11': '共 165 个 Magic UI 组件与示例，shadcn 风格，源码为完整 React 组件。',
  '21': '共 176 个 Inspira UI 示例，基于 Tailwind 与 Motion，源码为完整 Vue 组件。'
};

// 把 "animated-beam-demo-2" / "AnimatedBeamDemo2" / "CompareAutoplayDemo" 拆成 族 + 变体
function split(id, key) {
  const k = String(key);
  if (id === '21') {
    const fam = k.split('/')[0];
    const demo = k.split('/')[1] || '';
    const KW = [
      ['ColorsFromCssVariable', 'colors-from-css-variable'],
      ['TextColorChange', 'text-color-change'],
      ['CustomContent', 'custom-content'],
      ['RandomDirection', 'random-direction'],
      ['TopInBottomOut', 'top-in-bottom-out'],
      ['Autoplay', 'autoplay'],
      ['Fireworks', 'fireworks'],
      ['Cannons', 'cannons'],
      ['Delayed', 'delayed'],
      ['FullPage', 'full-page'],
      ['LinesOnly', 'lines-only'],
      ['Horizontal', 'horizontal'],
      ['Standard', 'standard'],
      ['Rounded', 'rounded'],
      ['Reverse', 'reverse'],
      ['Surface', 'surface'],
      ['Blobed', 'blobed'],
      ['Squared', 'squared'],
      ['Colored', 'colored'],
      ['Manual', 'manual'],
      ['Custom', 'custom'],
      ['Multi', 'multi-card'],
      ['Drag', 'drag'],
      ['Animated', 'animated'],
      ['Static', 'static'],
      ['Icon', 'icon'],
      ['Hero', 'hero'],
      ['Basic', 'basic'],
      ['Auto', 'auto'],
      ['Beams', 'beams'],
      ['Rays', 'rays']
    ];
    const famCamel = fam.replace(/-/g, '');
    const rest = demo.replace(new RegExp('^' + famCamel, 'i'), '');
    const hit = KW.find(([k2]) => rest.includes(k2));
    const digits = (demo.match(/(\d+)$/) || ['', ''])[1];
    return { fam, variant: digits ? digits : hit ? hit[1] : 'basic' };
  }
  const fam = famKeys.find((f) => k === f || k.startsWith(f + '-'));
  if (fam) {
    let rest = k.slice(fam.length).replace(/^-/, '');
    rest = rest.replace(/^demo-?/, '').replace(/-demo$/, '');
    if (!rest) rest = 'basic';
    if (/^\d+$/.test(rest)) rest = String(rest);
    return { fam, variant: rest };
  }
  return { fam: k, variant: 'basic' };
}

for (const id of process.argv.slice(2)) {
  const src = JSON.parse(
    fs.readFileSync(path.join(LIB, id, 'site', 'data.js'), 'utf8').replace(/^window\.GALLERY=/, '').replace(/;\s*$/, '')
  );
  const missingFam = new Set();
  const missingVar = new Set();
  const items = src.items.map((it) => {
    const { fam, variant } = split(id, it.key);
    const cn = FV.family[fam];
    let vcn = FV.variant[variant];
    if (!cn) missingFam.add(fam);
    if (cn && !vcn) {
      if (/^示例[一二三四五六七八九]$/.test(variant)) vcn = variant;
      else {
        missingVar.add(fam + '/' + variant);
        vcn = '';
      }
    }
    const out = { ...it };
    if (cn) out.compCn = cn;
    const base = variant === 'basic' || !vcn ? cn : cn + ' · ' + vcn;
    if (base) out.descCn = base;
    return out;
  });
  fs.mkdirSync(path.join(LIB, id, 'build'), { recursive: true });
  fs.writeFileSync(
    path.join(LIB, id, 'build', 'gallery.json'),
    JSON.stringify({ note: NOTES[id] || '', cats: src.cats, items }, null, 1),
    'utf8'
  );
  const noDesc = items.filter((i) => !i.descCn).length;
  console.log(id + ': ' + items.length + ' 条，缺族名 ' + missingFam.size + '，缺变体 ' + missingVar.size + '，无简介 ' + noDesc);
  if (missingFam.size) console.log('  族: ' + [...missingFam].join(', '));
  if (missingVar.size) console.log('  变体: ' + [...missingVar].slice(0, 40).join(', '));
}

