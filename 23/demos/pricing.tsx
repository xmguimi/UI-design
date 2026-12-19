import { Pricing } from "../components/pricing.tsx";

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
