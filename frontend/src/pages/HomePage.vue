<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";

import { useAppStore } from "../stores/app";

const route = useRoute();
const appStore = useAppStore();
const { t } = useI18n();

const envName = computed(() => import.meta.env.MODE);
const tokenLabel = computed(() => (appStore.hasToken ? t("home.tokenReady") : t("home.tokenEmpty")));
</script>

<template>
  <section class="workspace">
    <div class="workspace__intro">
      <p>{{ t("app.subtitle") }}</p>
      <h1>{{ t("home.title") }}</h1>
      <span>{{ t("home.description") }}</span>
    </div>

    <div class="metric-grid" aria-label="Application state">
      <article class="metric-item">
        <span>{{ t("home.environment") }}</span>
        <strong>{{ envName }}</strong>
      </article>
      <article class="metric-item">
        <span>{{ t("home.route") }}</span>
        <strong>{{ route.fullPath }}</strong>
      </article>
      <article class="metric-item">
        <span>{{ t("home.theme") }}</span>
        <strong>{{ t(`theme.${appStore.theme}`) }}</strong>
      </article>
      <article class="metric-item">
        <span>{{ t("home.locale") }}</span>
        <strong>{{ appStore.locale }}</strong>
      </article>
      <article class="metric-item">
        <span>{{ t("home.tokenStatus") }}</span>
        <strong>{{ tokenLabel }}</strong>
      </article>
    </div>

    <div class="workspace__details">
      <section>
        <h2>{{ t("home.httpLayer") }}</h2>
        <p>{{ t("home.httpDescription") }}</p>
      </section>
      <section>
        <h2>{{ t("home.storageLayer") }}</h2>
        <p>{{ t("home.storageDescription") }}</p>
      </section>
    </div>
  </section>
</template>
