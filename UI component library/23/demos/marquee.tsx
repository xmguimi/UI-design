import { Marquee } from "../components/marquee.tsx";

export function Demo() {
  return (
    <div className="w-[min(420px,92vw)]">
      <Marquee>
        {["动效", "源码", "可复制", "可预览", "可组合"].map((t) => (
          <span key={t} className="mx-4 rounded-full border border-border px-4 py-1 text-sm">{t}</span>
        ))}
      </Marquee>
    </div>
  );
}
