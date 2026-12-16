import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const dirs = [path.join(root, 'src18/components'), path.join(root, 'UI component library/18/components')];
let fixed = 0;

for (const dir of dirs) {
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.tsx'))) {
    const p = path.join(dir, f);
    const lines = fs.readFileSync(p, 'utf8').split('\n');
    let inTpl = false;
    let changed = false;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!inTpl) {
        // const __XXX = `  开头
        if (/=\s*`\s*$/.test(line) && /(STYLES|CSS|styles)/i.test(line)) {
          inTpl = true;
        } else if (/=\s*`/.test(line) && /(STYLES|CSS|styles)/i.test(line)) {
          // 单行开始的模板（少见），跳过
        }
        continue;
      }
      // 结束：一行以 `; 结尾
      if (/`\s*;\s*$/.test(line)) {
        inTpl = false;
        continue;
      }
      if (line.includes('`')) {
        lines[i] = line.replace(/`/g, '\\`');
        changed = true;
      }
    }
    if (changed) {
      fs.writeFileSync(p, lines.join('\n'), 'utf8');
      fixed++;
      console.log('fixed', f);
    }
  }
}
console.log('fixed files:', fixed);
