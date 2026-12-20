import { useRef } from "react";
import { AnimatedBeam } from "../components/animated-beam.tsx";

export function Demo() {
  const containerRef = useRef(null);
  const fromRef = useRef(null);
  const toRef = useRef(null);
  return (
    <div ref={containerRef} className="relative flex w-[min(420px,90vw)] items-center justify-between py-10">
      <div ref={fromRef} className="z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-xs">
        源
      </div>
      <div ref={toRef} className="z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-xs">
        端
      </div>
      <AnimatedBeam containerRef={containerRef} fromRef={fromRef} toRef={toRef} curvature={-40} />
      <AnimatedBeam containerRef={containerRef} fromRef={fromRef} toRef={toRef} curvature={40} reverse delay={1} />
    </div>
  );
}
