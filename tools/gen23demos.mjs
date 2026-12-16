import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const demoDir = path.join(root, 'UI component library/23/demos');
const meta = JSON.parse(fs.readFileSync(path.join(root, 'src23/meta.json'), 'utf8'));

const C = (k) => `../components/${k}.tsx`;

const custom = {
  'feature-grid': `
import { FeatureGrid } from "${C('feature-grid')}";

export function Demo() {
  return (
    <FeatureGrid
      heading="把官网组件搬回本地"
      description="每一条都是官方注册表源码，装好即可运行。"
      features={[
        { title: "官方源码", description: "直接来自 uibeats 注册表，未做改动。", colSpan: 2 },
        { title: "动效齐全", description: "基于 motion，节奏可调。" },
        { title: "默认样式", description: "自带 Tailwind 与主题变量。" },
        { title: "可组合", description: "区块由基础组件拼成。" },
      ]}
    />
  );
}
`,
  hero: `
import { Hero } from "${C('hero')}";

export function Demo() {
  return (
    <Hero
      eyebrow="UI Beats 组件库"
      title="把动效做成一件顺手的事"
      description="复制、粘贴、调整参数，十分钟做出一个像样的首屏。"
      primaryAction={{ label: "开始使用", href: "#" }}
      secondaryAction={{ label: "查看源码", href: "#" }}
      avatars={[{ name: "Ada Lovelace" }, { name: "Alan Turing" }, { name: "Grace Hopper" }]}
      proof="已有 2400 个团队在使用"
    />
  );
}
`,
  pricing: `
import { Pricing } from "${C('pricing')}";

export function Demo() {
  return (
    <Pricing
      heading="简单透明的价格"
      description="选一个合适的档位，随时可以更换。"
      tiers={[
        { name: "个人", price: "¥0", period: "/月", description: "自用足够", features: ["全部组件", "社区支持"], action: { label: "免费开始", href: "#" } },
        { name: "团队", price: "¥99", period: "/月", description: "协作与源码同步", features: ["全部组件", "源码同步", "优先支持"], action: { label: "立即订阅", href: "#" }, featured: true },
        { name: "企业", price: "定制", description: "私有部署", features: ["全部组件", "私有部署", "专属顾问"], action: { label: "联系我们", href: "#" } },
      ]}
    />
  );
}
`,
  'avatar-stack': `
import { AvatarStack } from "${C('avatar-stack')}";

export function Demo() {
  return (
    <AvatarStack
      avatars={[
        { name: "Ada Lovelace" },
        { name: "Alan Turing" },
        { name: "Grace Hopper" },
        { name: "Linus Torvalds" },
        { name: "Margaret Hamilton" },
      ]}
      max={4}
    />
  );
}
`,
  'expandable-card': `
import { ExpandableCard } from "${C('expandable-card')}";

export function Demo() {
  return (
    <div className="w-[min(420px,90vw)]">
      <ExpandableCard
        items={[
          { id: "a", title: "组件源码", meta: "2026-12-16", summary: "官方注册表里的原始实现", detail: "安装命令会同时装好依赖组件，源码不带占位与省略。" },
          { id: "b", title: "动效参数", meta: "文档", summary: "延迟、时长、缓动都可调", detail: "所有节奏参数都有默认值，改动一个数字就能换手感。" },
          { id: "c", title: "主题变量", meta: "样式", summary: "颜色走 CSS 变量", detail: "换一套 --background / --primary 就能整体换肤。" },
        ]}
      />
    </div>
  );
}
`,
  'liquid-tabs': `
import { LiquidTabs } from "${C('liquid-tabs')}";

export function Demo() {
  return (
    <LiquidTabs
      items={[
        { label: "全部", value: "all" },
        { label: "动效", value: "motion" },
        { label: "背景", value: "background" },
        { label: "文字", value: "text" },
      ]}
    />
  );
}
`,
  timeline: `
import { Timeline } from "${C('timeline')}";

export function Demo() {
  return (
    <div className="w-[min(460px,90vw)]">
      <Timeline
        items={[
          { id: "1", title: "抓取注册表", meta: "第一步", body: "从 registry.json 拿到全部条目与其依赖。" },
          { id: "2", title: "落盘源码", meta: "第二步", body: "把 files[].content 原样写入 components 目录。" },
          { id: "3", title: "打包预览", meta: "第三步", body: "esbuild 打成单文件，逐条渲染并可复制。" },
        ]}
      />
    </div>
  );
}
`,
  terminal: `
import { Terminal } from "${C('terminal')}";

export function Demo() {
  return (
    <div className="w-[min(520px,92vw)]">
      <Terminal
        title="uibeats — zsh"
        lines={[
          { kind: "command", text: "npx shadcn@latest add https://uibeats.com/r/fade-in.json" },
          { kind: "output", text: "✔ Checking registry." },
          { kind: "output", text: "✔ Installing dependencies: motion" },
          { kind: "success", text: "✔ Created components/demo/animation/fade-in.tsx" },
        ]}
      />
    </div>
  );
}
`,
  'comparison-slider': `
import { ComparisonSlider } from "${C('comparison-slider')}";

const Box = ({ label, from, to }) => (
  <div className="flex h-[220px] w-[min(460px,90vw)] items-center justify-center bg-gradient-to-br" style={{ ["--tw-gradient-from"]: from, ["--tw-gradient-to"]: to }}>
    <span className="text-lg font-semibold text-white">{label}</span>
  </div>
);

export function Demo() {
  return (
    <ComparisonSlider
      label="对比"
      before={<Box label="改造前" from="#1e3a8a" to="#0f172a" />}
      after={<Box label="改造后" from="#be185d" to="#111827" />}
    />
  );
}
`,
  'card-stack': `
import { CardStack } from "${C('card-stack')}";

export function Demo() {
  return (
    <CardStack autoplay={0} className="w-[260px]">
      {["第一张", "第二张", "第三张"].map((t) => (
        <div key={t} className="p-6">
          <p className="text-lg font-semibold">{t}</p>
          <p className="mt-2 text-sm text-muted-foreground">可以拖走顶部这张卡片。</p>
        </div>
      ))}
    </CardStack>
  );
}
`,
  dock: `
import { Dock, DockItem } from "${C('dock')}";

export function Demo() {
  return (
    <Dock>
      {["A", "B", "C", "D", "E"].map((k) => (
        <DockItem key={k} label={"应用 " + k}>
          <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-sm font-bold text-white">
            {k}
          </div>
        </DockItem>
      ))}
    </Dock>
  );
}
`,
  'orbiting-elements': `
import { OrbitingElements } from "${C('orbiting-elements')}";

export function Demo() {
  return (
    <div className="flex h-[300px] items-center justify-center">
      <OrbitingElements radius={110} duration={18}>
        {["◆", "●", "▲", "■"].map((s) => (
          <div key={s} className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-xs text-foreground">
            {s}
          </div>
        ))}
      </OrbitingElements>
    </div>
  );
}
`,
  'animated-beam': `
import { useRef } from "react";
import { AnimatedBeam } from "${C('animated-beam')}";

export function Demo() {
  const containerRef = useRef(null);
  const fromRef = useRef(null);
  const toRef = useRef(null);
  return (
    <div ref={containerRef} className="relative flex w-[min(420px,90vw)] items-center justify-between py-10">
      <div ref={fromRef} className="z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-xs">
        源
      </div>
      <div ref={toRef} className="z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-xs">
        端
      </div>
      <AnimatedBeam containerRef={containerRef} fromRef={fromRef} toRef={toRef} curvature={-40} />
      <AnimatedBeam containerRef={containerRef} fromRef={fromRef} toRef={toRef} curvature={40} reverse delay={1} />
    </div>
  );
}
`,
  'number-ticker': `
import { NumberTicker } from "${C('number-ticker')}";

export function Demo() {
  return (
    <div className="flex items-baseline gap-2 text-4xl font-bold">
      <NumberTicker value={2400} />
      <span className="text-base font-normal text-muted-foreground">个团队在用</span>
    </div>
  );
}
`,
  'split-flap': `
import { SplitFlap } from "${C('split-flap')}";

export function Demo() {
  return <SplitFlap text="UI BEATS" />;
}
`,
  'text-scramble': `
import { TextScramble } from "${C('text-scramble')}";

export function Demo() {
  return <TextScramble text="UI BEATS" className="text-2xl font-semibold" />;
}
`,
  'text-shine': `
import { TextShine } from "${C('text-shine')}";

export function Demo() {
  return <TextShine text="UI BEATS" className="text-2xl font-semibold" />;
}
`,
  'gradient-text': `
import { GradientText } from "${C('gradient-text')}";

export function Demo() {
  return <GradientText text="渐变文字" className="text-3xl font-bold" />;
}
`,
  'flip-words': `
import { FlipWords } from "${C('flip-words')}";

export function Demo() {
  return (
    <div className="text-2xl font-semibold">
      把<FlipWords words={["组件", "动效", "源码"]} />搬回家
    </div>
  );
}
`,
  'flip-card': `
import FlipCard from "${C('flip-card')}";

export function Demo() {
  return (
    <FlipCard
      frontContent={{ title: "悬停翻转", subtitle: "正面" }}
      backContent={{ title: "背面内容", description: "另一面的说明文字。" }}
    />
  );
}
`,
  'morphing-card': `
import MorphingCard from "${C('morphing-card')}";

export function Demo() {
  return (
    <MorphingCard
      contents={[
        { shape: "rectangle", title: "矩形", description: "最常规的一屏" },
        { shape: "circle", title: "圆形", description: "适合头像与图标" },
        { shape: "hexagon", title: "六边形", description: "强调差异的形状" },
      ]}
    />
  );
}
`,
  'glowing-card': `
import GlowingCard from "${C('glowing-card')}";

export function Demo() {
  return (
    <GlowingCard>
      <div className="p-6">
        <p className="text-lg font-semibold">辉光卡片</p>
        <p className="mt-2 text-sm text-muted-foreground">边框上有循环流动的光。</p>
      </div>
    </GlowingCard>
  );
}
`,
  'bento-grid': `
import { BentoGrid, BentoCard } from "${C('bento-grid')}";

export function Demo() {
  return (
    <div className="w-[min(520px,92vw)]">
      <BentoGrid columns={3}>
        <BentoCard colSpan={2}>
          <div className="p-5"><p className="font-semibold">大格</p><p className="text-sm text-muted-foreground">跨两列</p></div>
        </BentoCard>
        <BentoCard>
          <div className="p-5"><p className="font-semibold">小格</p></div>
        </BentoCard>
        <BentoCard>
          <div className="p-5"><p className="font-semibold">小格</p></div>
        </BentoCard>
        <BentoCard colSpan={2}>
          <div className="p-5"><p className="font-semibold">大格</p></div>
        </BentoCard>
      </BentoGrid>
    </div>
  );
}
`,
  'border-beam': `
import { BorderBeam } from "${C('border-beam')}";

export function Demo() {
  return (
    <div className="relative w-[min(360px,90vw)] overflow-hidden rounded-xl border border-border bg-card p-8">
      <p className="font-semibold">边框光束</p>
      <p className="mt-2 text-sm text-muted-foreground">光沿边框循环移动。</p>
      <BorderBeam />
    </div>
  );
}
`,
  'loading-button': `
import { LoadingButton } from "${C('loading-button')}";

export function Demo() {
  return (
    <LoadingButton
      onAction={() => new Promise((r) => setTimeout(r, 1600))}
      loadingText="提交中"
      successText="已完成"
    >
      提交表单
    </LoadingButton>
  );
}
`,
  'magnetic-button': `
import { MagneticButton } from "${C('magnetic-button')}";

export function Demo() {
  return <MagneticButton>把鼠标移过来</MagneticButton>;
}
`,
  'ripple-button': `
import { RippleButton } from "${C('ripple-button')}";

export function Demo() {
  return <RippleButton>点我试试</RippleButton>;
}
`,
  'shimmer-button': `
import { ShimmerButton } from "${C('shimmer-button')}";

export function Demo() {
  return <ShimmerButton>流光按钮</ShimmerButton>;
}
`,
  'rainbow-button': `
import { RainbowButton } from "${C('rainbow-button')}";

export function Demo() {
  return <RainbowButton>彩虹按钮</RainbowButton>;
}
`,
  'confetti-button': `
import { ConfettiButton } from "${C('confetti-button')}";

export function Demo() {
  return <ConfettiButton>撒彩带</ConfettiButton>;
}
`,
  'tilt-card': `
import { TiltCard } from "${C('tilt-card')}";

export function Demo() {
  return (
    <TiltCard className="w-[280px]">
      <div className="flex h-[180px] flex-col justify-end rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 p-5">
        <p className="font-semibold text-white">倾斜卡片</p>
        <p className="text-sm text-white/60">跟着鼠标做 3D 倾斜</p>
      </div>
    </TiltCard>
  );
}
`,
  'scratch-to-reveal': `
import { ScratchToReveal } from "${C('scratch-to-reveal')}";

export function Demo() {
  return (
    <ScratchToReveal width={300} height={180}>
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-500 to-teal-700 text-lg font-semibold text-white">
        刮开有奖
      </div>
    </ScratchToReveal>
  );
}
`,
  'shimmer-effect': `
import { ShimmerEffect } from "${C('shimmer-effect')}";

export function Demo() {
  return (
    <div className="flex w-[min(320px,90vw)] flex-col gap-3 text-muted-foreground">
      <ShimmerEffect height="1.25rem" />
      <ShimmerEffect height="0.9rem" width="80%" />
      <ShimmerEffect height="0.9rem" width="60%" />
    </div>
  );
}
`,
  'scroll-progress': `
import { ScrollProgress } from "${C('scroll-progress')}";

export function Demo() {
  return (
    <div className="flex h-[220px] w-[min(360px,90vw)] items-center justify-center rounded-xl border border-border">
      <p className="text-sm text-muted-foreground">进度条跟随页面滚动（窗口）</p>
      <ScrollProgress />
    </div>
  );
}
`,
  'marquee': `
import { Marquee } from "${C('marquee')}";

export function Demo() {
  return (
    <div className="w-[min(420px,92vw)]">
      <Marquee>
        {["动效", "源码", "可复制", "可预览", "可组合"].map((t) => (
          <span key={t} className="mx-4 rounded-full border border-border px-4 py-1 text-sm">{t}</span>
        ))}
      </Marquee>
    </div>
  );
}
`,
  'animated-list': `
import { AnimatedList } from "${C('animated-list')}";

export function Demo() {
  return (
    <AnimatedList>
      {["第一条消息", "第二条消息", "第三条消息"].map((t) => (
        <div key={t} className="rounded-lg border border-border bg-card p-3 text-sm">{t}</div>
      ))}
    </AnimatedList>
  );
}
`,
  'stagger-list': `
import { StaggerList } from "${C('stagger-list')}";

export function Demo() {
  return (
    <StaggerList>
      {["错峰", "依次", "入场", "成波浪"].map((t) => (
        <div key={t} className="rounded-lg border border-border bg-card p-3 text-sm">{t}</div>
      ))}
    </StaggerList>
  );
}
`,
  'scroll-reveal': `
import { ScrollReveal } from "${C('scroll-reveal')}";

export function Demo() {
  return (
    <div className="w-[min(360px,90vw)]">
      <ScrollReveal className="text-lg leading-relaxed">
        滚动时这段文字会逐词亮起来，往回滚又会暗下去，完全跟随滚动条的位置。
      </ScrollReveal>
    </div>
  );
}
`,
  'gravity-text-swap': `
import Comp from "${C('gravity-text-swap')}";

export function Demo() {
  return <Comp textArray={["组件", "动效", "源码"]} className="text-3xl font-bold" />;
}
`,
  'text-writer': `
import Comp from "${C('text-writer')}";

export function Demo() {
  return <Comp text="把官网组件搬回家" loop eraseOnComplete className="text-2xl font-semibold" />;
}
`,
};

const generic = (base, compName, isDefault) => {
  const imp = isDefault
    ? `import Comp from "${C(base)}";`
    : `import { ${compName} as Comp } from "${C(base)}";`;
  return `import React from "react";
${imp}

export function Demo() {
  return <Comp>示例内容</Comp>;
}
`;
};

const saved = JSON.parse(fs.readFileSync(path.join(root, 'src23/saved.json'), 'utf8'));
const byBase = new Map();
for (const s of saved) byBase.set(s.base, s.name);

let n = 0;
for (const m of meta) {
  if (custom[m.key]) {
    fs.writeFileSync(path.join(demoDir, m.key + '.tsx'), custom[m.key].trim() + '\n', 'utf8');
    n++;
    continue;
  }
  const p = path.join(root, 'UI component library/23/components', m.key + '.tsx');
  const src = fs.readFileSync(p, 'utf8');
  const def = src.match(/export\s+default\s+([A-Z][A-Za-z0-9_]*)/);
  let imp;
  if (def) {
    imp = `import Comp from "../components/${m.key}.tsx";`;
  } else {
    const named = src.match(/export\s+function\s+([A-Z][A-Za-z0-9_]*)/) || src.match(/export\s+const\s+([A-Z][A-Za-z0-9_]*)/);
    imp = named ? `import { ${named[1]} as Comp } from "../components/${m.key}.tsx";` : '';
  }
  fs.writeFileSync(
    path.join(demoDir, m.key + '.tsx'),
    `import React from "react";\n${imp}\n\nexport function Demo() {\n  return <Comp>示例内容</Comp>;\n}\n`,
    'utf8'
  );
}
console.log('custom demos:', n, 'total:', meta.length);
