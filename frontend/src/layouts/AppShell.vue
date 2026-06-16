<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, RouterView } from "vue-router";
import { useI18n } from "vue-i18n";
import { Window as RuntimeWindow } from "@wailsio/runtime";

import homeIcon from "../assets/svgs/home.svg";
import languageIcon from "../assets/svgs/language.svg";
import logoMini from "../assets/svgs/logo-mini.svg";
import moonIcon from "../assets/svgs/moon.svg";
import profileIcon from "../assets/svgs/profile-02.svg";
import settingsIcon from "../assets/svgs/settings.svg";
import sunIcon from "../assets/svgs/sun.svg";
import FloatingToolDock from "../components/FloatingToolDock.vue";
import { useAppStore } from "../stores/app";

const appStore = useAppStore();
const { t } = useI18n();

const themeIcon = computed(() => (appStore.theme === "dark" ? sunIcon : moonIcon));

function toggleLocale() {
  appStore.setLocale(appStore.locale === "zh-CN" ? "en-US" : "zh-CN");
}

function minimiseWindow() {
  void RuntimeWindow.Minimise().catch(() => undefined);
}

function toggleMaximiseWindow() {
  void RuntimeWindow.ToggleMaximise().catch(() => undefined);
}

function closeWindow() {
  void RuntimeWindow.Close().catch(() => undefined);
}
</script>

<template>
  <div class="app-shell">
    <header class="app-shell__header">
      <div class="app-shell__left">
        <div class="window-controls" aria-label="Window controls">
          <button class="window-control window-control--close" type="button" :aria-label="t('window.close')" @click="closeWindow" />
          <button
            class="window-control window-control--minimise"
            type="button"
            :aria-label="t('window.minimise')"
            @click="minimiseWindow"
          />
          <button
            class="window-control window-control--maximise"
            type="button"
            :aria-label="t('window.maximise')"
            @click="toggleMaximiseWindow"
          />
        </div>

        <RouterLink class="app-shell__brand" to="/" :aria-label="t('app.name')">
          <img class="app-shell__logo" :src="logoMini" :alt="t('app.name')" />
          <span>{{ t("app.name") }}</span>
        </RouterLink>

        <nav class="app-shell__nav" aria-label="Primary">
          <RouterLink to="/">{{ t("nav.home") }}</RouterLink>
          <RouterLink to="/profile">{{ t("nav.profile") }}</RouterLink>
        </nav>
      </div>

      <div class="app-shell__tools">
        <button class="tool-icon-button" type="button" :title="t('actions.toggleLanguage')" @click="toggleLocale">
          <img :src="languageIcon" alt="" aria-hidden="true" />
        </button>

        <button class="tool-icon-button" type="button" :title="t('actions.toggleTheme')" @click="appStore.toggleTheme">
          <img :src="themeIcon" alt="" aria-hidden="true" />
        </button>

        <RouterLink class="tool-icon-button tool-icon-button--settings" to="/settings" :aria-label="t('nav.settings')">
          <img :src="settingsIcon" alt="" aria-hidden="true" />
        </RouterLink>
      </div>
    </header>

    <nav class="app-shell__mobile-tabs" aria-label="Mobile primary">
      <RouterLink to="/" :aria-label="t('nav.home')">
        <img :src="homeIcon" alt="" aria-hidden="true" />
      </RouterLink>
      <RouterLink to="/profile" :aria-label="t('nav.profile')">
        <img :src="profileIcon" alt="" aria-hidden="true" />
      </RouterLink>
      <RouterLink to="/settings" :aria-label="t('nav.settings')">
        <img :src="settingsIcon" alt="" aria-hidden="true" />
      </RouterLink>
    </nav>

    <FloatingToolDock />

    <main class="app-shell__main">
      <RouterView />
      <footer class="app-shell__footer">
        <span>Wails Vue Starter</span>
        <span>MIT License.</span>
      </footer>
    </main>
  </div>
</template>
