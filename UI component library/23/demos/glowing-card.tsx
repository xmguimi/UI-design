import GlowingCard from "../components/glowing-card.tsx";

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
