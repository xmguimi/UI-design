# Bencho 免费区块库 · 本地镜像

[Bencho](https://bencho.dev) 免费区的完整镜像：**43 个可交互 React 区块 + 30 个合成界面音效**，外加一个中文化的静态画廊。画廊是纯 HTML，双击就开，每个区块在卡片里直接跑，点开看全尺寸、旁边就是对得上的 `.tsx` / `.css` 源码。

原项目 MIT，作者 Lorenzo Cabra。本仓库只做整理、索引和本地化说明，组件源码保持原样。

## 先看东西

在线看：<https://xmguimi.github.io/UI-design/02/>（GitHub Pages，推送后自动重建）。

本地看：双击 **`site/index.html`**。不装依赖、不起服务、不用命令行，浏览器里就是全部 43 个区块：左边按交互方式分组，卡片里实时运行，点开是详情（左边试用、右边源码与复制按钮），右上角切明暗，左下角试听 30 个音效。

## 改了区块之后

```bash
npm install
npm run site       # 扫 blocks/ → 重生成 site/ 的清单与源码，再打包成 site/blocks.js
npm run dev        # 起个本地服务看 site/（不是必须，双击也能看）
npm run check      # 只做类型检查
```

`site/` 里除了 `index.html`、`gallery.css`、`app.js` 是手写的，其余都是生成物：`manifest.js`（43 条元信息）、`sources.js`（源码，首次打开详情才加载）、`blocks.css`（43 份样式拼合）、`blocks.js`（React + framer-motion + 43 个区块打成一个 IIFE，离线可跑）。生成脚本在 `scripts/build-site.mjs` 与 `scripts/site.config.mjs`。

## 目录

```
site/              静态画廊（双击 index.html）—— 页面外壳 + 生成出来的清单、源码、打包脚本
blocks/            43 个区块，一个文件夹一个组件（tsx + css + README，原样保留）
sounds/            sounds.ts —— 30 个音效，Web Audio 合成，没有音频文件
site-src/          自动生成的打包入口（把 43 个区块挂到 window.__BENCHO）
scripts/           build-site.mjs（生成清单/源码/样式）、site.config.mjs（打包配置）
tokens.css         全库共用的 CSS 变量，接到自己主题就改这一个文件
assets/            上游 README 用的图
```

画廊里少数区块要用图片（`card-swap`、`image-compare`、`sound`、`huddle`），上游源码写的是站点绝对路径（`/lab/mount.jpg` 之类），本地没有那些文件。打包时把它们换成了 `site/media/` 下的示例图，**只影响预览**；`blocks/` 里的源码和详情面板里显示的代码都还是上游原样，换成自己的图就行。


## 拿一个区块走

**方式一：画廊里复制。** 选中区块，点「复制接入代码」，得到：

```tsx
import "./tokens.css"; // 项目里加一次就行
import { Toggle } from "./liq-toggle/Toggle";
import "./liq-toggle/Toggle.css";

<Toggle />
```

**方式二：shadcn 一条命令。** 也会从 Bencho 的 registry 直接落进项目（带依赖和样式）：

```bash
npx shadcn@latest add https://bencho.dev/r/liq-toggle.json
```

**方式三：手动拷。**

```bash
cp -r blocks/liq-toggle src/components/liq-toggle
npm install framer-motion lucide-react
```

拷完记得把 `tokens.css` 里的变量映射到你自己的设计系统（见下文）。每个区块文件夹里的 README 写着它接受哪些 props，官网上的旋钮就是那些 props。

> Next.js 里这些组件用到了 state 和指针事件，文件顶部加 `"use client"`。

## 43 个区块索引

### Hover · 指针经过（12）

- **自动化步骤卡** `action-node` —— 一张步骤卡，控件收在角上，hover 才展开。
- **ASCII 立方体** `ascii-wake` —— 点阵画的立方体，指针拖出一道光痕，字符在手下变粗又冷却回点。
- **上下文用量表** `context-meter` —— 上下文窗口的可视化：堆叠条或点阵，悬停点亮某一类。
- **放大镜 Dock** `dock` —— 图标朝光标膨胀，最近的长得最多。
- **表情回应** `emoji-reactions` —— 按下按钮，消息变成一排表情，选中后飞进回应条、计数滚动。
- **跟随眼睛** `eye-tracker` —— 软方块上的两只眼睛跟着光标转。
- **热力图** `heat-word` —— 点阵在光标下融成热力图，按一下换图案。
- **图片手风琴** `image-accordion` —— 悬停一张照片，它张开、邻居让位。
- **粒子** `particles` —— 点从指针散开再弹回原位，按一下放冲击波。
- **堆叠柱图** `stacked-bars` —— 一个月的访问量，扫过去某天被圈住，tooltip 跟着滑。
- **倾斜卡片** `tilt` —— 照片卡片随光标"陷下去"，和常见的浮起相反。
- **通知堆栈** `toast-stack` —— 三条通知叠在边缘，悬停弹开成列表。

### Press · 点击长按（13）

- **币种互换** `asset-swap` —— 点硬币换币种，翻箭头反转方向。
- **勾选清单** `checklist` —— 勾上时方框填充、勾线画入、文字划掉，三段各有节奏。
- **图像生成** `generate` —— 按一下，图片在玻璃下从大色块逐步"解析"出来。
- **语音房** `huddle` —— 两人语音房，加入时你的球弹进来，其他人让位。
- **点赞** `like` —— 心一按炸开，数字滚一位。
- **创建菜单** `liq-create` —— 一颗药丸按下去，摊开成它本来就是的菜单。
- **液态开关** `liq-toggle` —— 水滴过轨时拉长、横向变细、面积守恒，松手弹簧落位。
- **配色生成** `palette` —— 一组协调的色，按一下换一套。
- **搜索** `seek` —— 按搜索图标，它自己摊开成输入框。
- **正在播放** `sound` —— 播放条展开成全屏播放器，再折回来还是同一条。
- **步骤播放器** `step-player` —— 播放键按下，当前步填成条，再滑到下一个点。
- **砖块待办** `todo-tower` —— 待办像砖块堆着，抽走一块，上面自己落下来。
- **语音条** `voice-note` —— 按住录音画波形，往左滑丢弃，松手回放。

### Drag · 拖拽（11）

- **卡片换位** `card-swap` —— 一叠照片卡，甩走最前一张会沉到最后，其余前移。
- **拖拽球** `drag-ball` —— 一根手指能抓的球，抓住会涨、按住会扁。
- **可折叠钞票** `folding-bill` —— 能抓、能拖、能折的纸币。
- **玻璃球** `glass-bubble` —— 一团玻璃拖过照片，底下的画面被折射。
- **图片对比** `image-compare` —— 拖分割线比对两张图，甩一下会滑到边。
- **下拉刷新** `pull` —— 把卡片往下拉，越拉越长，过线松手才刷新。
- **滚轮计数** `rolling-counter` —— 数字像里程表逐列进位，可点、可长按加速、可拖拽甩动。
- **签名板** `signature` —— 笔迹随速度变细，Clear 倒放着把笔画收回去。
- **滑动确认** `slide-confirm` —— 推到尽头才算数，中途松手欠阻尼弹回。
- **弹弓** `slingshot` —— 往后拉，皮筋拉伸、到极限会抖，松手弹出去撞墙回位。
- **唤醒滑杆** `wake-slider` —— 没有把手的细条滑杆，快速划过时身后的条会弹起来。

### Slide · 拖动刻度（1）

- **时间轴** `time-scrubber` —— 拖尺子定时间，甩一下滑到最近刻度。

### Swipe · 滑动（1）

- **转盘轮播** `carousel` —— 卡片放在转盘上，随指针倾侧，可滑动旋转。

### Select · 选择（3）

- **裁切比例** `aspect` —— 在 4:3 / 1:1 / 3:4 之间切换，每次保持面积不变。
- **磁吸选择** `magnet-select` —— 按下某个选项它会涨大，其余被挤开。
- **指派成员** `picker` —— 从名单里选人，头像在 pill 里堆起来。

### Type · 输入（2）

- **浮动标签输入** `label-input` —— label 在你聚焦时抬到上边框里。
- **验证码输入** `one-time-code` —— 六个格子当一个输入框：粘贴、自动填充、退格都对。

> 分类取自各区块 README 的 `· Hover / Press / Drag …` 标记，索引由 `scripts/build-site.mjs` 扫描 `blocks/` 生成。新增或删除区块后跑 `npm run site`，画廊和清单会一起更新。

## 主题变量

区块里不出现任何硬编码颜色，只读 `tokens.css` 的这几个名字。接到自己的设计系统，改这一处就够：

```css
:root {
  --font-ui: "Inter", "Noto Sans SC", system-ui, sans-serif;
  --bg: #ffffff;          /* 页面底 */
  --card: #f7f7f6;        /* 区块所在的台面 */
  --surface-2: #f1f1f0;   /* 次级面：轨道、hover */
  --ink: #17181a;         /* 主线文字与标记 */
  --ink-rgb: 23, 24, 26;  /* 同上，给 rgba() 用 */
  --ink-2: #3c3b37;       /* 次级文字 */
  --ink-5: #85847e;       /* 提示 */
  --fill-slab: #ffffff;   /* 组件自己的面（卡片、药丸） */
  --fill-on: #17181a;     /* 落在面上的东西（开态轨道、把手） */
  --pane-edge: rgba(23, 24, 26, 0.08);
  --focus: #2231dd;
}
```

暗色是 `html[data-theme="dark"]` 上的一套同名变量，画廊右上角的按钮就是在切它；不写 `data-theme` 时跟随系统。

## 音效

`sounds/sounds.ts` 里 30 个音效全是 Web Audio 现场合成的，没有音频文件、没有包：

```ts
import { play, SOUND_NAMES } from "./sounds/sounds";

play("tick");
play("paid", { volume: 0.8 });
play("step", { pitch: 1.12 });
```

浏览器要求音频由用户手势触发，所以 `play()` 要挂在点击、触摸或按键里。默认关着，给个开关。

## 授权与来源

- 上游：<https://github.com/cabralorenzo/bencho>，站点 <https://bencho.dev>，MIT，见 `LICENSE`。
- 上游 README 原文保留在 `README.upstream.md`，第三方依赖许可见 `THIRD_PARTY.md`。
- 可以用在个人和商业项目里，不用署名；但不能把这些区块原样打包成"另一个组件库"分发或售卖，Bencho 的名字和 logo 也不在授权内。本仓库定位是本地资料与自有项目的取件处，不是发行版。
- 依赖：`framer-motion` + `lucide-react` 是基础；`huddle` 另需 `@outpacelabs/avatars`、`@phosphor-icons/react`，`drag-ball` 另需 `liquid-gooey`，其余区块不额外依赖。

## 已知限制

- 区块按 React 19 写，依赖 React 和 framer-motion，不是纯 CSS 组件。
- 部分区块体积固定（如 `huddle`、`folding-bill`），放进窄容器会被裁，画廊给了 460px 高的舞台就是这个原因。
- 上游是单人项目，43 个里质量不均：`tilt`、`palette`、`aspect` 偏实验，`liq-toggle`、`one-time-code`、`slide-confirm`、`toast-stack` 可以直接进生产。
- 图片类区块自带灰色占位，上游照片有授权限制，换成自己的图。
