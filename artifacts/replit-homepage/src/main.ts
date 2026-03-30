import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import App from "./App.vue";
import HomePage from "./pages/HomePage.vue";
import KindergartenDashboard from "./pages/KindergartenDashboard.vue";
import ChineseMusicDictionary from "./pages/ChineseMusicDictionary.vue";
import DirectorDashboard from "./pages/DirectorDashboard.vue";
import "./index.css";

const basePath = import.meta.env.BASE_URL;

const router = createRouter({
  history: createWebHistory(basePath),
  routes: [
    { path: "/", component: HomePage },
    { path: "/kindergarten", component: KindergartenDashboard },
    { path: "/chinese-music", component: ChineseMusicDictionary },
    { path: "/director", component: DirectorDashboard },
  ],
});

createApp(App).use(router).mount("#app");
