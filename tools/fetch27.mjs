import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'file:///C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/build27/node_modules/cheerio/dist/esm/index.js';

const REPO = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const ROOT = path.join(REPO, 'UI component library', '27');
const SRC = path.join(REPO, 'src27');

const PAGES = [
  ['buttons', '按钮', '基础控件'],
  ['cards', '卡片', '后台组件 Admin'],
  ['alerts', '提示条', '反馈'],
  ['avatars', '头像', '基础控件'],
  ['badges', '徽标', '基础控件'],
  ['dropdowns', '下拉菜单', '导航'],
  ['modals', '弹窗', '反馈'],
  ['pagination', '分页', '导航'],
  ['progress', '进度条', '后台组件 Admin'],
  ['spinners', '加载指示', '基础控件'],
  ['tables', '表格', '后台组件 Admin'],
  ['tabs', '标签页', '导航'],
  ['tooltips', '气泡提示', '反馈'],
  ['timeline', '时间线', '后台组件 Admin'],
  ['steps', '步骤条', '后台组件 Admin'],
  ['icons', '图标', '基础控件'],
  ['datagrid', '数据网格', '后台组件 Admin'],
  ['charts', '图表', '后台组件 Admin']
];

// 修饰词 → 中文
const MOD = [
  ['btn-primary', '主色'],
  ['btn-secondary', '次级'],
  ['btn-success', '成功'],
  ['btn-danger', '危险'],
  ['btn-warning', '警告'],
  ['btn-info', '信息'],
  ['btn-dark', '深色'],
  ['btn-light', '浅色'],
  ['btn-link', '链接'],
  ['btn-outline', '描边'],
  ['btn-ghost', '幽灵'],
  ['btn-pill', '胶囊'],
  ['btn-square', '方角'],
  ['btn-sm', '小尺寸'],
  ['btn-lg', '大尺寸'],
  ['btn-icon', '图标'],
  ['btn-loading', '加载态'],
  ['disabled', '禁用'],
  ['avatar-rounded', '圆形'],
  ['avatar-sm', '小尺寸'],
  ['avatar-lg', '大尺寸'],
  ['bg-primary', '主色底'],
  ['bg-success', '成功底'],
  ['bg-danger', '危险底'],
  ['bg-warning', '警告底'],
  ['bg-info', '信息底'],
  ['bg-dark', '深色底'],
  ['alert-success', '成功'],
  ['alert-danger', '危险'],
  ['alert-warning', '警告'],
  ['alert-info', '信息'],
  ['alert-dismissible', '可关闭'],
  ['badge-outline', '描边'],
  ['table-striped', '斑马纹'],
  ['table-hover', '悬停高亮'],
  ['table-bordered', '带边框'],
  ['progress-sm', '细条'],
  ['progress-lg', '粗条'],
  ['spinner-border', '环形'],
  ['spinner-grow', '扩散'],
  ['nav-tabs', '标签式'],
  ['nav-pills', '胶囊式'],
  ['card-sm', '紧凑'],
  ['card-stacked', '堆叠'],
  ['card-link', '链接卡'],
  ['card-inactive', '未激活'],
  ['tooltip', '标准'],
  ['modal-dialog-centered', '居中'],
  ['modal-sm', '小尺寸'],
  ['modal-lg', '大尺寸']
];

const BASE_CN = {
  buttons: '按钮',
  cards: '卡片',
  alerts: '提示条',
  avatars: '头像',
  badges: '徽标',
  dropdowns: '下拉菜单',
  modals: '弹窗',
  pagination: '分页',
  progress: '进度条',
  spinners: '加载指示',
  tables: '表格',
  tabs: '标签页',
  tooltips: '气泡提示',
  timeline: '时间线',
  steps: '步骤条',
  icons: '图标',
  datagrid: '数据网格',
  charts: '图表'
};

const cleanCode = (s) =>
  s
    .replace(/\r/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

fs.mkdirSync(SRC, { recursive: true });
fs.mkdirSync(path.join(ROOT, 'components'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'vendor', 'libs'), { recursive: true });

// 拷 CSS / JS / apexcharts
const DIST = path.join(REPO, 'build27', 'node_modules', '@tabler', 'core', 'dist');
fs.copyFileSync(path.join(DIST, 'css', 'tabler.min.css'), path.join(ROOT, 'vendor', 'tabler.min.css'));
fs.copyFileSync(path.join(DIST, 'js', 'tabler.min.js'), path.join(ROOT, 'vendor', 'tabler.min.js'));
const apexSrc = path.join(DIST, 'libs', 'apexcharts', 'apexcharts.min.js');
if (fs.existsSync(apexSrc)) fs.copyFileSync(apexSrc, path.join(ROOT, 'vendor', 'libs', 'apexcharts.min.js'));

const concurrency = 4;
const results = [];
let idx = 0;

async function worker() {
  while (idx < PAGES.length) {
    const [slug, cn, cat] = PAGES[idx++];
    const url = `https://tabler.io/docs/components/${slug}`;
    let html = '';
    const file = path.join(SRC, slug + '.html');
    if (fs.existsSync(file)) html = fs.readFileSync(file, 'utf8');
    else {
      for (let t = 0; t < 3 && !html; t++) {
        try {
          const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(60000) });
          if (r.ok) html = await r.text();
        } catch (e) {}
      }
      if (html) fs.writeFileSync(file, html, 'utf8');
    }
    if (!html) {
      results.push({ slug, error: true });
      continue;
    }
    results.push({ slug, cn, cat, html });
  }
}
await Promise.all(Array.from({ length: concurrency }, worker));

let total = 0;
const items = [];
const cats = new Map();

for (const [slug, cn, cat] of PAGES) {
  const rec = results.find((r) => r.slug === slug);
  if (!rec || rec.error) continue;
  const $ = cheerio.load(rec.html);
  const examples = $('div.example').toArray();
  let n = 0;
  for (const el of examples) {
    const $el = $(el);
    const preview = $el.html() || '';
    const codeEl = $el.nextAll('div.docs-example-code').first().find('pre code').first();
    const code = cleanCode(codeEl.text() || '');
    if (!preview.trim() || !code) continue;
    // 跳过纯说明块
    if (/^<div class="p-6[^"]*"><\/div>$/.test(preview.trim())) continue;
    n += 1;
    const key = `${slug}-${String(n).padStart(2, '0')}`;

    const base = BASE_CN[slug] || cn;
    const clsSet = new Set(
      ($el.find('[class]').addBack().toArray().length ? $el.find('[class]').toArray() : [])
        .flatMap((e) => ($(e).attr('class') || '').split(/\s+/))
        .filter(Boolean)
    );
    const has = (c) => [...clsSet].some((x) => x === c || x.endsWith('-' + c) || x.includes('-' + c + '-'));
    const COLORS = [
      ['primary', '主色'], ['secondary', '次级'], ['success', '成功'], ['danger', '危险'],
      ['warning', '警告'], ['info', '信息'], ['dark', '深色'], ['light', '浅色'], ['link', '链接']
    ];
    const STYLES = [
      ['outline', '描边'], ['ghost', '幽灵'], ['pill', '胶囊'], ['rounded', '圆角'],
      ['square', '方角'], ['icon', '图标'], ['loading', '加载态'], ['dismissible', '可关闭'],
      ['striped', '斑马纹'], ['hover', '悬停高亮'], ['bordered', '带边框'], ['centered', '居中'],
      ['stacked', '堆叠'], ['inactive', '未激活'], ['sm', '小尺寸'], ['lg', '大尺寸'], ['xl', '超大尺寸']
    ];
    const colorCn = COLORS.filter(([k]) => has(k)).map(([, t]) => t);
    const styleCn = STYLES.filter(([k]) => has(k)).map(([, t]) => t);
    const CHART_TYPE = { line: '折线图', area: '面积图', bar: '柱状图', donut: '环形图', pie: '饼图', radar: '雷达图', scatter: '散点图', bubble: '气泡图', heatmap: '热力图', polarArea: '极坐标图', radialBar: '径向条' };
    const chartType = /type:\s*['"](\w+)['"]/.exec(code)?.[1];
    const labels = $el
      .find('button, .btn, .badge, .alert, h1, h2, h3, h4, strong')
      .toArray()
      .map((e) => ($(e).text() || '').replace(/\s+/g, ' ').trim())
      .filter((t) => t && t.length <= 18);
    const uniqLabels = [...new Set(labels)].slice(0, 3);
    const styles = [...new Set(styleCn.filter((s) => s !== '圆角' && !(base === '图标' && s === '图标')))].slice(0, 2);
    let colorPart = colorCn.length > 1 ? '多色' : colorCn[0] || '';
    const palette = ['blue', 'azure', 'indigo', 'purple', 'pink', 'red', 'orange', 'yellow', 'lime', 'green', 'teal', 'cyan'].filter((c) => has(c));
    if (palette.length >= 3) colorPart = '调色板';
    if (has('disabled')) colorPart = '禁用' + colorPart;
    let compCn = '';
    if (slug === 'charts') {
      compCn = (CHART_TYPE[chartType] || '图表');
    } else {
      let stylePart = styles.join('');
      if (styles.includes('小尺寸') && styles.includes('大尺寸')) stylePart = '尺寸对比';
      compCn = stylePart + colorPart + base;
      if (!stylePart && !colorPart && uniqLabels.length === 1 && uniqLabels[0].length <= 8 && !/[按钮]/.test(uniqLabels[0])) compCn = base + ' · ' + uniqLabels[0];
    }
    const coreClasses = [...clsSet]
      .filter((c) => !/^(row|col|g-|p-|m-|d-|text-|w-|h-|flex|justify|align|flex-|position|overflow|border|font|gap)/.test(c))
      .slice(0, 4);
    const firstLine = code.split('\n').filter((l) => l.trim())[0].replace(/\s+/g, ' ').slice(0, 90);

    // 示例的交互脚本通常在文档页里紧跟其后的独立 <script> 中，按预览里出现的 id 配对捞回来
    const ids = [...preview.matchAll(/id="([^"]+)"/g)].map((m) => m[1]);
    const pageScripts = [...rec.html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    const picked = pageScripts.filter((s) => ids.some((id) => id.length > 4 && s.includes(id)));
    const inlineScripts = (code.match(/<script[\s\S]*?<\/script>/g) || []).join('\n');
    const scripts = [inlineScripts, ...picked.map((s) => `<script>${s}</script>`)].filter(Boolean).join('\n');
    const needsApex = /ApexCharts/.test(scripts);
    if (slug === 'charts') {
      const t2 = /"type"\s*:\s*"(\w+)"/.exec(scripts)?.[1] || /type:\s*['"](\w+)['"]/.exec(scripts)?.[1] || chartType;
      compCn = CHART_TYPE[t2] || '图表';
      if (/sparkline/.test(scripts)) compCn += '（迷你）';
    }
    const strippedCode = code.replace(/<script[\s\S]*?<\/script>/g, '').trim();

    const page = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${compCn} · Tabler</title>
<link rel="stylesheet" href="../vendor/tabler.min.css">
<style>
  html,body{margin:0;height:100%;background:#f6f8fb}
  body{font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
  .demo-wrap{min-height:100vh;display:grid;place-items:center;padding:26px;box-sizing:border-box}
  .demo-wrap > *{max-width:100%}
</style>
</head>
<body>
<div class="demo-wrap">${preview}</div>
${needsApex ? '<script src="../vendor/libs/apexcharts.min.js"></script>' : ''}
${scripts}
<script src="../vendor/tabler.min.js"></script>
</body>
</html>`;
    fs.writeFileSync(path.join(ROOT, 'components', key + '.html'), page, 'utf8');

    const descCn = 'Tabler 官方示例' +
      (uniqLabels.length ? '，演示「' + uniqLabels.join(' / ') + '」等实例' : '') +
      '；关键类名 ' + (coreClasses.map((c) => '.' + c).join(' ') || '见源码') + '，可直接复制到项目。';
    items.push({
      key,
      name: `${slug} #${n}`,
      compCn,
      descCn,
      cat,
      catCn: cat,
      url: './components/' + key + '.html',
      src: strippedCode + (scripts ? '\n\n/* ------ 交互脚本 ------ */\n\n' + scripts : '')
    });
    cats.set(cat, (cats.get(cat) || 0) + 1);
    total += 1;
  }
  console.log(`${slug}: ${n} examples`);
}

const dashPath = path.join(ROOT, 'pages', 'dashboard.html');
if (fs.existsSync(dashPath)) {
  const dash = fs.readFileSync(dashPath, 'utf8');
  items.unshift({
    key: 'full-dashboard',
    name: 'dashboard',
    compCn: '整页后台 · Dashboard',
    descCn: 'Tabler 官方 dashboard 整页模板（欢迎卡、KPI 卡、折线/环形/柱状图、侧栏导航、顶部菜单），本地自带 CSS/JS 与图表库，缩放看整页效果。',
    cat: '整页后台',
    catCn: '整页后台',
    url: './pages/dashboard.html',
    src: dash
  });
  cats.set('整页后台', 1);
}

const payload = {
  items,
  cats: ['整页后台', ...[...cats.keys()].filter((k) => k !== '整页后台')].map((k) => ({ key: k, cn: k })),
  note: 'Tabler 1.8.4（MIT）官方文档示例 + 一张官方 dashboard 整页模板，本地跑的是 Tabler 自带的 CSS/JS，离线可用；弹层里是完整 HTML，直接复制。'
};
// 同页重名加序号
const seen = new Map();
for (const it of items) {
  const c = (seen.get(it.compCn) || 0) + 1;
  seen.set(it.compCn, c);
  if (c > 1) {
    it.compCn = `${it.compCn} · 变体 ${c}`;
  }
}
fs.mkdirSync(path.join(ROOT, 'build'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'build', 'gallery.json'), JSON.stringify(payload), 'utf8');
console.log('TOTAL', total);
