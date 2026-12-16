import { FlipWords } from "../components/flip-words.tsx";

export function Demo() {
  return (
    <div className="text-2xl font-semibold">
      把<FlipWords words={["组件", "动效", "源码"]} />搬回家
    </div>
  );
}
