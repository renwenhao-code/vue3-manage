import "../mock"; // ✅ 静态导入，确保最先执行
import { createApp } from "vue";
import App from "./App.vue";
import "@/style.css";
import '@/assets/css/main.css'
import { createPinia } from "pinia";
import Router from "./router/index.js";

import BaseButton from "@/components/baseButton/index.vue";



const app = createApp(App);

app.component("BaseButton", BaseButton);
const pinia = createPinia();

app.use(pinia);
app.use(Router);
app.mount("#app");
