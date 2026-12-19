import { BentoGrid, BentoCard } from "../components/bento-grid.tsx";

export function Demo() {
  return (
    <div className="w-[min(520px,92vw)]">
      <BentoGrid columns={3}>
        <BentoCard colSpan={2}>
          <div className="p-5"><p className="font-semibold">大格</p><p className="text-sm text-muted-foreground">跨两列</p></div>
        </BentoCard>
        <BentoCard>
          <div className="p-5"><p className="font-semibold">小格</p></div>
        </BentoCard>
        <BentoCard>
          <div className="p-5"><p className="font-semibold">小格</p></div>
        </BentoCard>
        <BentoCard colSpan={2}>
          <div className="p-5"><p className="font-semibold">大格</p></div>
        </BentoCard>
      </BentoGrid>
    </div>
  );
}
