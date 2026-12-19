import FlipCard from "../components/flip-card.tsx";

export function Demo() {
  return (
    <FlipCard
      frontContent={{ title: "悬停翻转", subtitle: "正面" }}
      backContent={{ title: "背面内容", description: "另一面的说明文字。" }}
    />
  );
}
