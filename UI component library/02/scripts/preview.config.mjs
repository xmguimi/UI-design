import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

/* 把画廊编译成一个自包含的 index.html：双击就能开，不需要起服务。
   用于资料库里的静态预览，正式开发还是走 npm run dev。 */
export default defineConfig({
  root: "playground",
  plugins: [react(), viteSingleFile()],
  build: {
    outDir: "../preview",
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});
