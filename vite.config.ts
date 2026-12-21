import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import { ElementPlusResolver } from "unplugin-vue-components/resolvers";
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
      dts: "src/auto-imports.d.ts", // 自动生成的类型声明文件路径
    }),
    Components({
      resolvers: [ElementPlusResolver()],
      dts: "src/components.d.ts", // 自动生成的组件声明文件路径
    }),
  ],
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
