import { LiquidTabs } from "../components/liquid-tabs.tsx";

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
