import { Hero } from "../components/hero.tsx";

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
