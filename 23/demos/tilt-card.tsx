import { TiltCard } from "../components/tilt-card.tsx";

export function Demo() {
  return (
    <TiltCard className="w-[280px]">
      <div className="flex h-[180px] flex-col justify-end rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 p-5">
        <p className="font-semibold text-white">倾斜卡片</p>
        <p className="text-sm text-white/60">跟着鼠标做 3D 倾斜</p>
      </div>
    </TiltCard>
  );
}
