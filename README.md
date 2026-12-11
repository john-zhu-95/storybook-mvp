# Storybook Platform

一个基于 Vue 3、TypeScript 和 Vite 开发的组件文档与预览平台。

## 技术栈

- Vue 3
- TypeScript
- Vite
- pnpm workspace
- Vitest
- Volta

## 环境要求

- Node.js 22.23.2
- pnpm 10.23.0

进入项目后，Volta 会自动选择正确的 Node 版本。

## 安装依赖

```powershell
pnpm install
```

## 本地开发

同时启动 Manager 和 Preview：

```powershell
pnpm dev
```

访问地址：

- Manager：http://localhost:5173
- Preview：http://localhost:5175

## 检查与构建

```powershell
# 单元测试
pnpm test

# TypeScript 类型检查
pnpm type-check

# 生产构建
pnpm build

# Playwright E2E 测试
pnpm test:e2e
```

生产构建完成后，可以启动静态预览：

```powershell
pnpm preview:static
```

访问 http://localhost:5180。

## Docker 本地运行

构建镜像：

```powershell
docker build -t storybook-platform:local .
```

启动容器：

```powershell
docker run -d --name storybook-platform-local -p 8080:80 storybook-platform:local
```

访问 http://localhost:8080。

## 项目结构

```text
apps/manager      管理端，负责组件列表、Controls 和文档
apps/preview      预览端，通过 iframe 渲染 Story
packages/core     Manager 与 Preview 的通信协议
packages/compiler Story 文件编译器
packages/demo-components 示例组件和 Story
tests/e2e         Playwright 端到端测试
```

## CI

GitHub Actions 配置位于 `.github/workflows/ci.yml`，会执行依赖安装、单元测试、类型检查、生产构建和 E2E 测试。
