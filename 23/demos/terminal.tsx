import { Terminal } from "../components/terminal.tsx";

export function Demo() {
  return (
    <div className="w-[min(520px,92vw)]">
      <Terminal
        title="uibeats — zsh"
        lines={[
          { kind: "command", text: "npx shadcn@latest add https://uibeats.com/r/fade-in.json" },
          { kind: "output", text: "✔ Checking registry." },
          { kind: "output", text: "✔ Installing dependencies: motion" },
          { kind: "success", text: "✔ Created components/demo/animation/fade-in.tsx" },
        ]}
      />
    </div>
  );
}
