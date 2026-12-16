import { StaggerList } from "../components/stagger-list.tsx";

export function Demo() {
  return (
    <StaggerList>
      {["错峰", "依次", "入场", "成波浪"].map((t) => (
        <div key={t} className="rounded-lg border border-border bg-card p-3 text-sm">{t}</div>
      ))}
    </StaggerList>
  );
}
