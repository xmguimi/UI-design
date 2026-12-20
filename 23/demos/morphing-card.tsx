import MorphingCard from "../components/morphing-card.tsx";

export function Demo() {
  return (
    <MorphingCard
      contents={[
        { shape: "rectangle", title: "矩形", description: "最常规的一屏" },
        { shape: "circle", title: "圆形", description: "适合头像与图标" },
        { shape: "hexagon", title: "六边形", description: "强调差异的形状" },
      ]}
    />
  );
}
