# Wails Vue Starter

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](../../LICENSE)
![Wails](https://img.shields.io/badge/Wails-v3%20alpha-f97316)
![Go](https://img.shields.io/badge/Go-1.26-00ADD8?logo=go&logoColor=white)
![Vue](https://img.shields.io/badge/Vue-3-42b883)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6)

[English](../../README.md) | 简体中文

一个用于构建桌面应用的 Wails v3 Starter，后端使用 Go，前端使用 Vue 3。项目提供清晰的目录结构、精致的无边框应用壳、主题切换、多语言、本地前端存储，以及一个简易但可替换的 axios 请求层，同时不绑定任何 UI 组件库。

## 预览

| 桌面亮色 | 桌面暗色 |
| --- | --- |
| <img src="../images/desktop-light.png" alt="桌面亮色预览" width="390"> | <img src="../images/desktop-dark.png" alt="桌面暗色预览" width="390"> |

| 移动端亮色 | 移动端暗色 |
| --- | --- |
| <img src="../images/mobile-light.png" alt="移动端亮色预览" width="235"> | <img src="../images/mobile-dark.png" alt="移动端暗色预览" width="235"> |

## 功能

- 基于 Wails v3 alpha 的桌面应用 Starter，Go 应用层保持轻量。
- Vue 3 + TypeScript 前端，按 app、router、stores、services、styles、layouts、pages、components 拆分。
- 无边框桌面应用壳，包含自定义窗口控制按钮和可拖动导航栏区域。
- 基于 CSS Variables 和 LESS 的亮暗色主题。
- 使用 `vue-i18n` 的中英文多语言能力，并持久化语言偏好。
- Pinia 应用状态，内置主题、语言和示例 token 状态持久化。
- 可替换的 storage driver，默认提供 localStorage 风格实现。
- 简易 axios 封装，包含请求 helpers、token 注入、超时和错误标准化。
- 响应式应用壳，桌面端顶部导航，移动端底部 tab。

## 技术栈

| 领域 | 依赖 / 工具 | 用途 |
| --- | --- | --- |
| 桌面运行时 | Wails v3 alpha | Go 驱动的桌面应用壳 |
| 后端 | Go | 应用启动和 Wails 服务 |
| 前端框架 | Vue 3 | UI 组合 |
| 语言 | TypeScript | 类型化前端开发 |
| 构建工具 | Vite | 前端开发服务器和生产构建 |
| 状态管理 | Pinia | 应用状态和持久化入口 |
| 路由 | vue-router | 页面导航 |
| 国际化 | vue-i18n | 中文和英文消息 |
| HTTP | axios | 可选请求客户端封装 |
| 样式 | LESS + CSS variables | 主题和全局样式 |
| 任务工具 | Wails task wrapper | 通过 `wails3 task` 执行可选快捷任务 |

## 环境要求

- 已安装 Go。
- 已安装 Node.js 和 npm。
- 已安装 Wails v3 alpha CLI，并可通过 `wails3` 调用。
- Wails 任务快捷命令可以通过 `wails3 task` 使用。

## 快速开始

安装前端依赖：

```bash
cd frontend
npm install
cd ..
```

启动开发模式：

```bash
wails3 dev -config ./build/config.yml -port 9245
```

也可以使用 Wails 任务快捷命令：

```bash
wails3 task dev
```

前端开发服务器默认使用 `9245` 端口。

## 构建

为当前平台创建生产构建：

```bash
wails3 **build**
```

也可以使用 Wails 任务快捷命令：

```bash
wails3 task build
```

原生可执行文件会生成到 `bin/` 目录。

## 项目结构

```text
.
├── build/                  # Wails 构建资源和平台打包文件
├── docs/
│   ├── images/             # README 预览图
│   └── zh/README.md        # 中文 README
├── frontend/
│   ├── src/app/            # Vue 应用装配和运行时初始化
│   ├── src/assets/         # 图片和 SVG 资源
│   ├── src/components/     # 共享 Vue 组件
│   ├── src/i18n/           # vue-i18n 配置和语言消息
│   ├── src/layouts/        # 全局应用壳
│   ├── src/pages/          # 路由页面
│   ├── src/router/         # vue-router 配置
│   ├── src/services/       # HTTP 和 storage 服务
│   ├── src/stores/         # Pinia stores
│   ├── src/styles/         # LESS tokens、基础样式和主题变量
│   └── src/types/          # 共享前端类型
├── internal/
│   ├── app/                # Wails 应用和窗口配置
│   ├── config/             # 共享应用元数据
│   └── services/           # Wails 服务注册和服务包
├── main.go                 # 应用入口和前端资源嵌入
└── Taskfile.yml            # 常用开发和构建任务
```

## 前端说明

前端基础设施保持小而清晰：

- `src/services/http` 导出 `httpClient`、`request` 和 `normalizeHttpError`。
- `src/services/storage` 暴露 `StorageDriver` 接口和默认本地存储 driver。
- `src/stores/app.ts` 通过 storage 层持久化主题、语言和 token 类状态。
- `src/styles/tokens.less` 与 `src/styles/base.less` 定义全局主题系统。

## 后端说明

Go API 建议添加到 `internal/services` 下。新增或修改导出的服务方法后，重新生成 Wails bindings：

```bash
wails3 generate bindings -clean=true -ts
```

正常执行 `wails3 dev` 或 `wails3 build` 时也会在流程中重新生成 bindings。

## 应用图标

基础图标位于 `build/appicon.png`。平台图标由它生成：

```bash
cd build
wails3 generate icons -input appicon.png -macfilename darwin/icons.icns -windowsfilename windows/icon.ico -iconcomposerinput appicon.icon -macassetdir darwin
```

## 项目状态

这是一个 Starter 模板。公开 API 和目录结构在稳定版本前仍可能调整。

## 许可证

本项目基于 [MIT License](../../LICENSE) 开源。
