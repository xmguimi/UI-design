import { NumberTicker } from "../components/number-ticker.tsx";

export function Demo() {
  return (
    <div className="flex items-baseline gap-2 text-4xl font-bold">
      <NumberTicker value={2400} />
      <span className="text-base font-normal text-muted-foreground">个团队在用</span>
    </div>
  );
}
