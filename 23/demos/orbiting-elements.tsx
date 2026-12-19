import { OrbitingElements } from "../components/orbiting-elements.tsx";

export function Demo() {
  return (
    <div className="flex h-[300px] items-center justify-center">
      <OrbitingElements radius={110} duration={18}>
        {["◆", "●", "▲", "■"].map((s) => (
          <div key={s} className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-xs text-foreground">
            {s}
          </div>
        ))}
      </OrbitingElements>
    </div>
  );
}
