import { FeatureGrid } from "../components/feature-grid.tsx";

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
