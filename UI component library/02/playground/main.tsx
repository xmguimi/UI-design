import { StrictMode, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "../tokens.css";
import "./gallery.css";
import { BLOCKS, CATEGORIES, type BlockMeta } from "./registry";
import { play, SOUND_NAMES } from "../sounds/sounds";

/* 单个 block 的接入代码，够你直接贴进项目 */
function snippet(b: BlockMeta) {
  const dir = `./${b.slug}`;
  const name = b.file.split("/").pop()!.replace(/\.tsx$/, "");
  return `import "./tokens.css"; // 项目里加一次就行
import { ${name} } from "${dir}/${name}";
import "${dir}/${name}.css";

<${name} />`;
}

function Icon({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35",
  sun: "M12 4V2m0 20v-2m8-8h2M2 12h2m13.66-5.66 1.41-1.41M4.93 19.07l1.41-1.41m0-11.32L4.93 4.93m14.14 14.14-1.41-1.41M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  moon: "M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z",
  sound: "M11 5 6 9H3v6h3l5 4V5Zm5.5 3.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12",
  copy: "M9 9h11v11H9zM4 4h11v3M4 4v11h3",
  check: "M4 12.5l5 5L20 6.5",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
};

function App() {
  const [dark, setDark] = useState(() => matchMedia("(prefers-color-scheme: dark)").matches);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("liq-toggle");
  const [soundsOpen, setSoundsOpen] = useState(false);
  const [copied, setCopied] = useState<"none" | "code" | "cmd">("none");
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BLOCKS;
    return BLOCKS.filter(b =>
      (b.title + " " + b.slug + " " + b.desc + " " + b.category).toLowerCase().includes(q)
    );
  }, [query]);

  const groups = useMemo(
    () => CATEGORIES.map(c => ({ c, items: filtered.filter(b => b.category === c) }))
      .filter(g => g.items.length > 0),
    [filtered]
  );

  const index = Math.max(0, filtered.findIndex(b => b.slug === active));
  const block = filtered.find(b => b.slug === active) ?? filtered[0] ?? BLOCKS[0];

  useEffect(() => {
    if (stageRef.current) stageRef.current.scrollTop = 0;
  }, [block.slug]);

  function copy(text: string, kind: "code" | "cmd") {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(kind);
      setTimeout(() => setCopied("none"), 1600);
    }).catch(() => { /* 剪贴板被拒就静默 */ });
  }

  function step(d: number) {
    if (!filtered.length) return;
    const next = filtered[(index + d + filtered.length) % filtered.length];
    setActive(next.slug);
  }

  return (
    <div className="g">
      <header className="g-top">
        <div className="g-brand">
          <span className="g-mark"><Icon d={ICONS.grid} size={15} /></span>
          <span className="g-title">Bencho</span>
          <span className="g-pill">free 43</span>
        </div>

        <label className="g-search">
          <Icon d={ICONS.search} />
          <span className="sr">搜索区块</span>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="搜索：drag / toast / 开关…"
            spellCheck={false}
          />
          {query && (
            <button className="g-clear" onClick={() => setQuery("")} aria-label="清空">
              <Icon d="M6 6l12 12M18 6L6 18" size={13} />
            </button>
          )}
        </label>

        <div className="g-tools">
          <button className="g-btn" onClick={() => setSoundsOpen(v => !v)} aria-pressed={soundsOpen}>
            <Icon d={ICONS.sound} />
            <span>音效 30</span>
          </button>
          <button className="g-btn g-icon" onClick={() => setDark(d => !d)} aria-label="切换明暗">
            <Icon d={dark ? ICONS.sun : ICONS.moon} />
          </button>
        </div>
      </header>

      <div className="g-body">
        <aside className="g-side">
          <div className="g-count">
            <span>{filtered.length} 个区块</span>
            <span className="g-dim">MIT</span>
          </div>
          {groups.map(g => (
            <div className="g-group" key={g.c}>
              <div className="g-group-head">
                <span>{g.c}</span>
                <span className="g-dim">{g.items.length}</span>
              </div>
              {g.items.map(b => (
                <button
                  key={b.slug}
                  className={"g-item" + (b.slug === block.slug ? " on" : "")}
                  onClick={() => setActive(b.slug)}
                >
                  <span className="g-item-title">{b.title}</span>
                  <span className="g-item-slug">{b.slug}</span>
                </button>
              ))}
            </div>
          ))}
          {!filtered.length && (
            <p className="g-empty">没有匹配的区块，试试 drag、press、counter。</p>
          )}
        </aside>

        <main className="g-main">
          <div className="g-stage" key={block.slug} ref={stageRef}>
            <block.Component />
          </div>

          <section className="g-info" key={block.slug + "-info"}>
            <div className="g-info-head">
              <h2>{block.title}</h2>
              <span className="g-cat">{block.category}</span>
              <span className="g-slug">{block.slug}</span>
            </div>
            <p className="g-desc">{block.desc}</p>

            <div className="g-chips">
              <span className="g-chip g-file">{block.file}</span>
              {block.deps.map(d => <span className="g-chip" key={d}>{d}</span>)}
            </div>

            <div className="g-actions">
              <button className="g-act" onClick={() => copy(snippet(block), "code")}>
                <Icon d={copied === "code" ? ICONS.check : ICONS.copy} />
                <span>{copied === "code" ? "已复制" : "复制接入代码"}</span>
              </button>
              <button className="g-act g-ghost" onClick={() => copy(`npx shadcn@latest add https://bencho.dev/r/${block.slug}.json`, "cmd")}>
                <Icon d={copied === "cmd" ? ICONS.check : ICONS.copy} />
                <span>{copied === "cmd" ? "已复制" : "复制 shadcn 命令"}</span>
              </button>
              <div className="g-arrows">
                <button className="g-btn g-icon" onClick={() => step(-1)} aria-label="上一个"><Icon d={ICONS.left} /></button>
                <span className="g-pos">{index + 1}/{filtered.length}</span>
                <button className="g-btn g-icon" onClick={() => step(1)} aria-label="下一个"><Icon d={ICONS.right} /></button>
              </div>
            </div>
          </section>

          <footer className="g-foot">
            <span>组件源码在 <code>blocks/</code> 目录，一个区块 = 组件 + 样式 + README。</span>
            <span>来自 bencho.dev，MIT。</span>
          </footer>
        </main>
      </div>

      {soundsOpen && (
        <div className="g-drawer" role="dialog" aria-label="音效">
          <div className="g-drawer-head">
            <span>30 个界面音效 · 点一下试听</span>
            <button className="g-clear" onClick={() => setSoundsOpen(false)} aria-label="关闭">
              <Icon d="M6 6l12 12M18 6L6 18" size={14} />
            </button>
          </div>
          <div className="g-sounds">
            {SOUND_NAMES.map(n => (
              <button key={n} onClick={() => play(n)}>{n}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode><App /></StrictMode>
);
