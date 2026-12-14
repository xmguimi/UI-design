/* 把 site-src/index.ts 打成 site/blocks.js（IIFE，无模块、file:// 可直接跑） */
import { defineConfig } from "vite";

/* demo 用的图片：上游源码写的是站点绝对路径（/lab/mount.jpg 等），
   本地没有这些文件，换成 site/media/ 下的同名图。只影响运行，
   详情面板里看到的仍然是上游原样源码。 */
const MEDIA = {
  "/lab/mount.jpg": "media/mount.jpg",
  "/lab/flower.jpg": "media/flower.jpg",
  "/lab/scratch-mountain.jpg": "media/mountain-scratch.jpg",
  "/lab/butterfly.jpg": "media/butterfly.jpg",
  "/blocks/xray-2.jpg": "media/xray.jpg",
  "/blocks/yak.jpg": "media/yak.jpg",
  "/crowd/one.jpg": "media/face-one.jpg",
  "/crowd/four.jpg": "media/face-four.jpg",
};

function demoMedia() {
  return {
    name: "bencho-demo-media",
    enforce: "pre",
    transform(code, id) {
      if (!/[\\/]blocks[\\/]/.test(id) || !id.endsWith(".tsx")) return null;
      let out = code;
      let hit = false;
      for (const [from, to] of Object.entries(MEDIA)) {
        if (out.includes(`"${from}"`)) { out = out.split(`"${from}"`).join(`"${to}"`); hit = true; }
      }
      return hit ? { code: out, map: null } : null;
    },
  };
}

export default defineConfig({
  plugins: [demoMedia()],
  /* 打包成给浏览器直接跑的 IIFE，把库里的 process.env 判断钉死 */
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
    "process.env": "({})",
  },
  build: {
    outDir: "site",
    emptyOutDir: false,
    minify: true,
    target: "es2020",
    lib: {
      entry: "site-src/index.ts",
      formats: ["iife"],
      name: "BenchoArchive",
      fileName: () => "blocks.js",
    },
  },
  logLevel: "warn",
});
