import { ScrollProgress } from "../components/scroll-progress.tsx";

export function Demo() {
  return (
    <div className="flex h-[220px] w-[min(360px,90vw)] items-center justify-center rounded-xl border border-border">
      <p className="text-sm text-muted-foreground">进度条跟随页面滚动（窗口）</p>
      <ScrollProgress />
    </div>
  );
}
