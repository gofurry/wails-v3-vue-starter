<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, RouterView, useRoute } from "vue-router";
import { useI18n } from "vue-i18n";

import { useAppStore } from "../stores/app";
import type { LocaleCode } from "../types/app";

const route = useRoute();
const appStore = useAppStore();
const { t } = useI18n();

const routeTitle = computed(() => {
  const titleKey = route.meta.titleKey;
  return typeof titleKey === "string" ? t(titleKey) : t("nav.home");
});

function handleLocaleChange(event: Event) {
  appStore.setLocale((event.target as HTMLSelectElement).value as LocaleCode);
}
</script>

<template>
  <div class="app-shell">
    <header class="app-shell__header">
      <div class="app-shell__brand">
        <span class="app-shell__mark">W3</span>
        <div>
          <strong>{{ t("app.name") }}</strong>
          <span>{{ routeTitle }}</span>
        </div>
      </div>

      <nav class="app-shell__nav" aria-label="Primary">
        <RouterLink to="/">{{ t("nav.home") }}</RouterLink>
        <RouterLink to="/settings">{{ t("nav.settings") }}</RouterLink>
      </nav>

      <div class="app-shell__tools">
        <button class="icon-button" type="button" :title="t('actions.toggleTheme')" @click="appStore.toggleTheme">
          {{ appStore.theme === "dark" ? "L" : "D" }}
        </button>
        <select :value="appStore.locale" aria-label="Language" @change="handleLocaleChange">
          <option value="zh-CN">{{ t("locale.zhCN") }}</option>
          <option value="en-US">{{ t("locale.enUS") }}</option>
        </select>
      </div>
    </header>

    <main class="app-shell__main">
      <RouterView />
    </main>
  </div>
</template>
