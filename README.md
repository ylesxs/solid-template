# SolidJS + Rspack + TypeScript

一个客户端应用模板，使用 SolidJS 2、Rspack 2 和 TypeScript 7，内置多路由、按需加载的中英语言包和构建时环境变量。

## 开始开发

使用 Node.js 22.12 或更新版本，以及 npm。

```sh
npm ci
npm run dev
```

使用 pnpm 时，执行 `pnpm install --frozen-lockfile`，再执行 `pnpm dev` 或 `pnpm build`。切换包管理器前，先停止使用当前依赖的进程，并将旧的 `node_modules` 移出原位置。

开发服务器运行在 `http://127.0.0.1:3000`，修改源码后会刷新页面。

| 命令 | 用途 |
| --- | --- |
| `npm run typecheck` | 检查应用源码与 Rspack 配置的类型 |
| `npm run build` | 先检查类型，再生成 `dist/` |
| `npm run preview` | 本地预览已构建的 `dist/`，端口 4173 |

构建产物的入口为 `dist/index.html`。入口和按需加载的 JS、CSS 分别输出到 `dist/assets/js/` 和 `dist/assets/css/`。需要输出为独立文件的 Rspack 资源模块统一放在 `dist/assets/media/`。

## 目录结构

```text
.
├── index.html              # 页面模板
├── .env.example            # 可公开的构建时配置示例
├── rspack.config.ts        # 入口、编译规则、开发服务器
├── tsconfig.json           # 浏览器源码的类型配置
├── tsconfig.rspack.json    # Node.js 构建配置的类型配置
└── src/
    ├── main.tsx            # 挂载应用
    ├── App.tsx             # 应用布局和顶层 Provider
    ├── config/            # 应用读取的公开环境变量
    ├── i18n/              # 语言切换、加载器和词典
    ├── router/            # 路由配置
    ├── pages/             # 按路由加载的页面
    ├── styles.css          # 全局样式
    ├── css.d.ts            # 声明 CSS 副作用导入
    └── features/
        └── counter/        # 计数器组件与自己的样式
```

新功能可先放在 `src/features/<功能名>/`，把组件和仅供该功能使用的样式、类型放在一起，再由对应的页面组合使用。

## 国际化

首次加载只请求当前语言的词典。切换语言时再请求目标语言，成功后会记住语言偏好。新增文案时，在 `src/i18n/messages/` 的两份词典中补齐同一个键，并在组件里通过 `useI18n().t(key)` 读取。新增语言时，在 `src/i18n/catalogs.ts` 注册语言选项和动态导入。

## 环境变量

复制 `.env.example` 为项目根目录的 `.env`，再设置需要的值。系统环境变量优先于 `.env`。修改后重启开发服务器或重新构建，生产预览使用已构建的值。

| 变量 | 用途 |
| --- | --- |
| `APP_DEFAULT_LOCALE` | 无已保存语言偏好时的默认语言，支持 `zh-CN` 和 `en`，缺省时使用 `zh-CN` |
| `APP_TITLE` | 覆盖网页标题和应用标题，留空时使用词典中的标题 |

Rspack 只把上述两个变量注入客户端。它们会出现在 JavaScript 构建产物中，请仅填写公开值。

## 路由

路由表位于 `src/router/router.ts`。现有页面为首页 `/`、关于页 `/about` 和未匹配路径的 404 页面。在路由表中添加新页面时可沿用 `lazy(() => import(...))`。

开发服务器和生产预览都已启用 History 回退。部署到静态托管时，将应用部署在站点根路径，并把未匹配到静态文件的应用路径回退到 `index.html`，以支持直接访问和刷新子路由。

Babel 使用 SolidJS 官方插件编译 JSX，由 TypeScript 独立检查类型。CSS 通过 Rspack 内置规则处理。

## Tailwind CSS

Tailwind CSS v4 通过 `@tailwindcss/webpack` 接入 Rspack。全局入口为 `src/styles.css`，扫描 `src/` 和 `index.html`。可以在 Solid JSX 中直接使用完整的工具类，例如 `class="flex flex-wrap gap-2"`。

模板使用 Tailwind 的主题和工具类，沿用现有的全局基础样式。项目级主题变量可在 `src/styles.css` 中用 `@theme` 定义。

- [SolidJS 手动配置](https://docs.solidjs.com/getting-started/manual-setup/)
- [Rspack 配置](https://rspack.rs/config/)
- [Solid Router](https://docs.solidjs.com/reference/solid-router/)
- [Rspack 的 Tailwind CSS 配置](https://rspack.rs/guide/languages/css#tailwind-css)
