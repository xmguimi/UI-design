import fs from "node:fs";
import path from "node:path";

const root = process.argv[2];
const blocksDir = path.join(root, "blocks");
const dirs = fs.readdirSync(blocksDir, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name)
  .sort();

const items = dirs.map(slug => {
  const dir = path.join(blocksDir, slug);
  const files = fs.readdirSync(dir);
  const tsx = files.find(f => f.endsWith(".tsx"));
  const src = fs.readFileSync(path.join(dir, tsx), "utf8");
  const names = [...src.matchAll(/export function (\w+)/g)].map(m => m[1]);
  const exportName = names[names.length - 1];

  const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8").split(/\r?\n/);
  const title = readme[0].replace(/^#\s*/, "").trim();
  const descLine = readme.slice(1).find(l => l.trim() && !l.startsWith("#")) || "";
  const desc = descLine.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
  const catMatch = readme.join("\n").match(/·\s*([A-Za-z]+)/);
  const category = catMatch ? catMatch[1] : "Other";
  const deps = ["framer-motion", "lucide-react"].filter(d => src.includes(`"${d}"`));
  if (src.includes("liquid-gooey")) deps.push("liquid-gooey");
  if (src.includes("@outpacelabs/avatars")) deps.push("@outpacelabs/avatars");
  if (src.includes("@phosphor-icons/react")) deps.push("@phosphor-icons/react");

  return { slug, title, desc, category, exportName, file: `${tsx}`, deps };
});

const imports = items.map((it, i) => {
  const base = it.file.replace(/\.tsx$/, "");
  return `import { ${it.exportName} as C${i} } from "../blocks/${it.slug}/${base}";\nimport "../blocks/${it.slug}/${base}.css";`;
}).join("\n");

const body = items.map((it, i) => `  {
    slug: "${it.slug}",
    title: ${JSON.stringify(it.title)},
    desc: ${JSON.stringify(it.desc)},
    category: "${it.category}",
    file: "blocks/${it.slug}/${it.file}",
    deps: ${JSON.stringify(it.deps)},
    Component: C${i},
  },`).join("\n");

const out = `/* 自动生成，请勿手改 —— 由 scripts/build-registry.mjs 根据 blocks/ 目录生成 */
import type { ComponentType } from "react";

${imports}

export type BlockCategory = "Hover" | "Press" | "Drag" | "Swipe" | "Type" | "Select" | "Slide" | "Other";

export type BlockMeta = {
  slug: string;
  title: string;
  desc: string;
  category: BlockCategory;
  file: string;
  deps: string[];
  Component: ComponentType;
};

export const BLOCKS: BlockMeta[] = [
${body}
];

export const CATEGORIES: BlockCategory[] = ["Hover", "Press", "Drag", "Swipe", "Type", "Select", "Slide"];
`;

fs.mkdirSync(path.join(root, "playground"), { recursive: true });
fs.writeFileSync(path.join(root, "playground", "registry.tsx"), out, "utf8");
console.log(`generated ${items.length} blocks`);
console.log(items.map(i => `${i.category.padEnd(6)} ${i.slug.padEnd(16)} ${i.exportName}`).join("\n"));
