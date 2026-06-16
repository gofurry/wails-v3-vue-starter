<script setup lang="ts">
import { ref, watch } from "vue";
import { useI18n } from "vue-i18n";

import { useAppStore } from "../stores/app";
import type { LocaleCode, ThemeMode } from "../types/app";

const appStore = useAppStore();
const { t } = useI18n();
const tokenDraft = ref(appStore.token);

watch(
  () => appStore.token,
  (token) => {
    tokenDraft.value = token;
  },
);

function handleThemeChange(event: Event) {
  appStore.setTheme((event.target as HTMLSelectElement).value as ThemeMode);
}

function handleLocaleChange(event: Event) {
  appStore.setLocale((event.target as HTMLSelectElement).value as LocaleCode);
}

function saveToken() {
  appStore.setToken(tokenDraft.value);
}

function clearToken() {
  appStore.clearToken();
  tokenDraft.value = "";
}
</script>

<template>
  <section class="settings">
    <div class="settings__intro">
      <h1>{{ t("settings.title") }}</h1>
      <p>{{ t("settings.description") }}</p>
    </div>

    <div class="settings__section">
      <label for="theme-mode">{{ t("settings.appearance") }}</label>
      <select id="theme-mode" :value="appStore.theme" @change="handleThemeChange">
        <option value="light">{{ t("theme.light") }}</option>
        <option value="dark">{{ t("theme.dark") }}</option>
      </select>
    </div>

    <div class="settings__section">
      <label for="locale-code">{{ t("settings.language") }}</label>
      <select id="locale-code" :value="appStore.locale" @change="handleLocaleChange">
        <option value="zh-CN">{{ t("locale.zhCN") }}</option>
        <option value="en-US">{{ t("locale.enUS") }}</option>
      </select>
    </div>

    <div class="settings__section settings__section--stacked">
      <label for="auth-token">{{ t("settings.authToken") }}</label>
      <div class="inline-form">
        <input
          id="auth-token"
          v-model="tokenDraft"
          type="text"
          autocomplete="off"
          :placeholder="t('settings.tokenPlaceholder')"
          @keyup.enter="saveToken"
        />
        <button type="button" @click="saveToken">{{ t("actions.save") }}</button>
        <button class="button-secondary" type="button" @click="clearToken">{{ t("actions.clear") }}</button>
      </div>
      <p>{{ t("settings.tokenHelp") }}</p>
    </div>
  </section>
</template>
