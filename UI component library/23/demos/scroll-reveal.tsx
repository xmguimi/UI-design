import { ScrollReveal } from "../components/scroll-reveal.tsx";

export function Demo() {
  return (
    <div className="w-[min(360px,90vw)]">
      <ScrollReveal className="text-lg leading-relaxed">
        滚动时这段文字会逐词亮起来，往回滚又会暗下去，完全跟随滚动条的位置。
      </ScrollReveal>
    </div>
  );
}
