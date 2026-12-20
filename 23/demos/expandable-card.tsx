import { ExpandableCard } from "../components/expandable-card.tsx";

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
