import { createI18n } from "vue-i18n";

import type { LocaleCode } from "../types/app";
import { messages } from "./messages";

export const i18n = createI18n({
  legacy: false,
  locale: "zh-CN",
  fallbackLocale: "zh-CN",
  messages,
});

export function setLocale(locale: LocaleCode) {
  i18n.global.locale.value = locale;
  document.documentElement.lang = locale;
}
