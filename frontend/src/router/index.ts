import { createRouter, createWebHashHistory, type RouteRecordRaw } from "vue-router";

import AppShell from "../layouts/AppShell.vue";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    component: AppShell,
    children: [
      {
        path: "",
        name: "home",
        component: () => import("../pages/HomePage.vue"),
        meta: {
          titleKey: "nav.home",
        },
      },
      {
        path: "profile",
        name: "profile",
        component: () => import("../pages/ProfilePage.vue"),
        meta: {
          titleKey: "nav.profile",
        },
      },
      {
        path: "settings",
        name: "settings",
        component: () => import("../pages/SettingsPage.vue"),
        meta: {
          titleKey: "nav.settings",
        },
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/",
  },
];

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
});
