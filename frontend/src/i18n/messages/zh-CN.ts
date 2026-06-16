export default {
  app: {
    name: "Wails Vue Starter",
    subtitle: "Vue 3、TypeScript、Pinia、i18n、axios 与 LESS 已就位。",
  },
  nav: {
    home: "主页",
    profile: "个人资料",
    settings: "设置",
  },
  actions: {
    clear: "清除",
    save: "保存",
    toggleLanguage: "切换语言",
    toggleTheme: "切换主题",
  },
  window: {
    close: "关闭窗口",
    minimise: "最小化窗口",
    maximise: "最大化窗口",
  },
  home: {
    title: "应用起始页",
    description: "这里提供桌面应用常用能力的基础入口。",
    environment: "运行环境",
    route: "当前路由",
    theme: "主题",
    locale: "语言",
    tokenStatus: "Token 状态",
    tokenReady: "已写入",
    tokenEmpty: "未写入",
    httpLayer: "请求层",
    httpDescription: "axios 实例和 request 封装已创建，业务 API 可继续放在 services 目录。",
    storageLayer: "存储层",
    storageDescription: "当前默认使用 localStorage driver，后续可替换为 Wails 原生存储桥。",
  },
  settings: {
    title: "应用设置",
    description: "验证主题、多语言和本地状态存储的最小闭环。",
    appearance: "外观",
    language: "语言",
    authToken: "本地 Token",
    tokenPlaceholder: "输入 token",
    tokenHelp: "Token 会通过 Pinia 同步到 storage driver。",
  },
  theme: {
    light: "亮色",
    dark: "暗色",
  },
  locale: {
    zhCN: "简体中文",
    enUS: "English",
  },
};
