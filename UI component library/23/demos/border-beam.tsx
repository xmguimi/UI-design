import { BorderBeam } from "../components/border-beam.tsx";

export function Demo() {
  return (
    <div className="relative w-[min(360px,90vw)] overflow-hidden rounded-xl border border-border bg-card p-8">
      <p className="font-semibold">边框光束</p>
      <p className="mt-2 text-sm text-muted-foreground">光沿边框循环移动。</p>
      <BorderBeam />
    </div>
  );
}
