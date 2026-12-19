import { AnimatedList } from "../components/animated-list.tsx";

export function Demo() {
  return (
    <AnimatedList>
      {["第一条消息", "第二条消息", "第三条消息"].map((t) => (
        <div key={t} className="rounded-lg border border-border bg-card p-3 text-sm">{t}</div>
      ))}
    </AnimatedList>
  );
}
