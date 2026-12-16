import { ShimmerEffect } from "../components/shimmer-effect.tsx";

export function Demo() {
  return (
    <div className="flex w-[min(320px,90vw)] flex-col gap-3 text-muted-foreground">
      <ShimmerEffect height="1.25rem" />
      <ShimmerEffect height="0.9rem" width="80%" />
      <ShimmerEffect height="0.9rem" width="60%" />
    </div>
  );
}
