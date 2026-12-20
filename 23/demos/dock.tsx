import { Dock, DockItem } from "../components/dock.tsx";

export function Demo() {
  return (
    <Dock>
      {["A", "B", "C", "D", "E"].map((k) => (
        <DockItem key={k} label={"应用 " + k}>
          <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-sm font-bold text-white">
            {k}
          </div>
        </DockItem>
      ))}
    </Dock>
  );
}
