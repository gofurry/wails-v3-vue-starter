export default {
  app: {
    name: "Wails v3 Lab",
    subtitle: "Vue 3, TypeScript, Pinia, i18n, axios, and LESS are ready.",
  },
  nav: {
    home: "Workspace",
    settings: "Settings",
  },
  actions: {
    clear: "Clear",
    save: "Save",
    toggleTheme: "Toggle theme",
  },
  home: {
    title: "Frontend Skeleton",
    description: "A clean working surface for future desktop application features.",
    environment: "Environment",
    route: "Current Route",
    theme: "Theme",
    locale: "Language",
    tokenStatus: "Token Status",
    tokenReady: "Saved",
    tokenEmpty: "Empty",
    httpLayer: "HTTP Layer",
    httpDescription: "The axios instance is ready for feature API modules under services.",
    storageLayer: "Storage Layer",
    storageDescription: "The default driver uses localStorage and can later be swapped for a Wails native bridge.",
  },
  settings: {
    title: "App Settings",
    description: "A minimal loop for theme, language, and local state persistence.",
    appearance: "Appearance",
    language: "Language",
    authToken: "Local Token",
    tokenPlaceholder: "Enter lab token",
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
