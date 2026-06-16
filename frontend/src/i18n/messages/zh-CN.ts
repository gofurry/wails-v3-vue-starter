export default {
  app: {
    name: "Wails v3 预研台",
    subtitle: "Vue 3、TypeScript、Pinia、i18n、axios 与 LESS 已就位。",
  },
  nav: {
    home: "工作台",
    settings: "设置",
  },
  actions: {
    clear: "清除",
    save: "保存",
    toggleTheme: "切换主题",
  },
  home: {
    title: "前端骨架",
    description: "这里是后续业务功能进入桌面应用前的基础工作面。",
    environment: "运行环境",
    route: "当前路由",
    theme: "主题",
    locale: "语言",
    tokenStatus: "Token 状态",
    tokenReady: "已写入",
    tokenEmpty: "未写入",
    httpLayer: "请求层",
    httpDescription: "axios 实例已创建，后续可在 services 目录扩展业务 API。",
    storageLayer: "存储层",
    storageDescription: "当前默认使用 localStorage driver，后续可替换为 Wails 原生存储桥。",
  },
  settings: {
    title: "应用设置",
    description: "验证主题、多语言和本地状态存储的最小闭环。",
    appearance: "外观",
    language: "语言",
    authToken: "本地 Token",
    tokenPlaceholder: "输入预研 token",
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
