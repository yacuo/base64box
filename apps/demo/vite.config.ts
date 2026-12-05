import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  // 本站使用 hash 路由，不需要 SPA 回退；
  // 设为 mpa 可避免缺失的旧 assets 被回退成 index.html（浏览器会把 HTML 当 JS 执行，导致整页失效）。
  appType: "mpa",
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  preview: {
    // 每次重建后强制浏览器拿最新的 index.html，避免引用已删除的旧资源。
    headers: {
      "Cache-Control": "no-store",
    },
  },
});
