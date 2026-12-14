import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from '@tailwindcss/vite'
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
  // base: "rwh-github.github.io/manage3",
  server: {
    open: false, // 自动打开浏览器
    proxy: {
      "/gold": {
        target: "http://127.0.0.1:3000",
      },
    },
  },
});
