// 单键组件站点（10/11/21 这类）补中文名与简介：node tools/apply-desc-simple.mjs <id> <json>
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const LIB = path.join(ROOT, 'UI component library');
const [id, jsonFile] = process.argv.slice(2);
const MAP = JSON.parse(fs.readFileSync(jsonFile, 'utf8'));
const NOTES = {
  '10': '共 174 个 React Bits 组件与动效：动画、背景、组件、微交互、文字动画五组，源码为完整 React + CSS/WebGL 实现。',
  '11': '共 165 个 Magic UI 组件与示例，shadcn 风格，源码为完整 React 组件。',
  '21': '共 176 个 Inspira UI 示例，基于 Tailwind 与 Motion，源码为完整 Vue 组件。'
};

const src = JSON.parse(
  fs.readFileSync(path.join(LIB, id, 'site', 'data.js'), 'utf8').replace(/^window\.GALLERY=/, '').replace(/;\s*$/, '')
);
const missing = [];
const items = src.items.map((it) => {
  const parts = String(it.key).split('/');
  const last = parts[parts.length - 1];
  const e = MAP[it.key] || MAP[last] || MAP[it.compCn] || MAP[it.name];
  if (!e) missing.push(it.key);
  return e ? { ...it, compCn: e.cn, descCn: e.d } : { ...it };
});

fs.mkdirSync(path.join(LIB, id, 'build'), { recursive: true });
fs.writeFileSync(
  path.join(LIB, id, 'build', 'gallery.json'),
  JSON.stringify({ note: NOTES[id] || '', cats: src.cats, items }, null, 1),
  'utf8'
);
console.log(id + ': ' + items.length + ' 条，未匹配 ' + missing.length + (missing.length ? ' -> ' + missing.join(', ') : ''));
