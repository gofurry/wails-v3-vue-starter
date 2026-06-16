export default {
  app: {
    name: "Wails Vue Starter",
    subtitle: "Vue 3, TypeScript, Pinia, i18n, axios, and LESS are ready.",
  },
  nav: {
    home: "Home",
    profile: "Profile",
    settings: "Settings",
  },
  actions: {
    clear: "Clear",
    save: "Save",
    toggleLanguage: "Toggle language",
    toggleTheme: "Toggle theme",
  },
  window: {
    close: "Close window",
    minimise: "Minimise window",
    maximise: "Maximise window",
  },
  home: {
    title: "Application Start",
    description: "A clean entry point for common desktop application capabilities.",
    environment: "Environment",
    route: "Current Route",
    theme: "Theme",
    locale: "Language",
    tokenStatus: "Token Status",
    tokenReady: "Saved",
    tokenEmpty: "Empty",
    httpLayer: "HTTP Layer",
    httpDescription: "The axios instance and request wrapper are ready for feature API modules under services.",
    storageLayer: "Storage Layer",
    storageDescription: "The default driver uses localStorage and can later be swapped for a Wails native bridge.",
  },
  settings: {
    title: "App Settings",
    description: "A minimal loop for theme, language, and local state persistence.",
    appearance: "Appearance",
    language: "Language",
    authToken: "Local Token",
    tokenPlaceholder: "Enter token",
    tokenHelp: "The token syncs from Pinia into the storage driver.",
  },
  theme: {
    light: "Light",
    dark: "Dark",
  },
  locale: {
    zhCN: "Simplified Chinese",
    enUS: "English",
  },
};
