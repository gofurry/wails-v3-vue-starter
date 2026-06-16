import { defineStore } from "pinia";

import { setLocale } from "../i18n";
import { storage } from "../services/storage";
import type { LocaleCode, ThemeMode } from "../types/app";

const STORAGE_KEYS = {
  locale: "app.locale",
  theme: "app.theme",
  token: "auth.token",
} as const;

const defaultTheme: ThemeMode = "light";
const defaultLocale: LocaleCode = "zh-CN";

function isThemeMode(value: unknown): value is ThemeMode {
  return value === "light" || value === "dark";
}

function isLocaleCode(value: unknown): value is LocaleCode {
  return value === "zh-CN" || value === "en-US";
}

function applyTheme(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme;
}

export const useAppStore = defineStore("app", {
  state: () => ({
    theme: defaultTheme as ThemeMode,
    locale: defaultLocale as LocaleCode,
    token: "",
  }),
  getters: {
    hasToken: (state) => Boolean(state.token),
  },
  actions: {
    hydrate() {
      const storedTheme = storage.get<ThemeMode>(STORAGE_KEYS.theme);
      const storedLocale = storage.get<LocaleCode>(STORAGE_KEYS.locale);
      const storedToken = storage.get<string>(STORAGE_KEYS.token);

      this.theme = isThemeMode(storedTheme) ? storedTheme : defaultTheme;
      this.locale = isLocaleCode(storedLocale) ? storedLocale : defaultLocale;
      this.token = typeof storedToken === "string" ? storedToken : "";

      applyTheme(this.theme);
      setLocale(this.locale);
    },
    setTheme(theme: ThemeMode) {
      this.theme = theme;
      storage.set(STORAGE_KEYS.theme, theme);
      applyTheme(theme);
    },
    toggleTheme() {
      this.setTheme(this.theme === "dark" ? "light" : "dark");
    },
    setLocale(locale: LocaleCode) {
      this.locale = locale;
      storage.set(STORAGE_KEYS.locale, locale);
      setLocale(locale);
    },
    setToken(token: string) {
      this.token = token.trim();
      storage.set(STORAGE_KEYS.token, this.token);
    },
    clearToken() {
      this.token = "";
      storage.remove(STORAGE_KEYS.token);
    },
  },
});
