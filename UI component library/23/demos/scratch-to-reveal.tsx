import { ScratchToReveal } from "../components/scratch-to-reveal.tsx";

export function Demo() {
  return (
    <ScratchToReveal width={300} height={180}>
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-500 to-teal-700 text-lg font-semibold text-white">
        刮开有奖
      </div>
    </ScratchToReveal>
  );
}
