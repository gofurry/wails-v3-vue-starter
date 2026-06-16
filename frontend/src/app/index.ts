import { createApp } from "vue";

import App from "../App.vue";
import { i18n } from "../i18n";
import { router } from "../router";
import { pinia } from "../stores";
import { useAppStore } from "../stores/app";
import "../styles/index.less";
import { initialiseWindowRuntime } from "./window";

export function bootstrap() {
  const app = createApp(App);

  app.use(pinia);
  app.use(router);
  app.use(i18n);

  const appStore = useAppStore();
  appStore.hydrate();

  app.mount("#app");
  initialiseWindowRuntime();
}
