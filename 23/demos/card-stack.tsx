import { CardStack } from "../components/card-stack.tsx";

export function Demo() {
  return (
    <CardStack autoplay={0} className="w-[260px]">
      {["第一张", "第二张", "第三张"].map((t) => (
        <div key={t} className="p-6">
          <p className="text-lg font-semibold">{t}</p>
          <p className="mt-2 text-sm text-muted-foreground">可以拖走顶部这张卡片。</p>
        </div>
      ))}
    </CardStack>
  );
}
