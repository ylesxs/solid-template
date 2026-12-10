# SolidJS 模板协作规范

本仓库是使用 SolidJS 2、Solid Router 2、Rspack 2、TypeScript 7 和 Tailwind CSS v4 的客户端应用模板。开发环境使用 Node.js 22.12 或更新版本及 npm。按任务范围修改现有代码，先查看相邻实现和调用方。

## 按任务选择技能

| 任务 | 技能 |
| --- | --- |
| 编写 SolidJS 2 组件、响应式逻辑或异步流程 | [solidjs-v2](.agents/skills/solidjs-v2/SKILL.md) |
| 审查 SolidJS 2 的响应式和 DOM 行为 | [solidjs-v2-reviewer](.agents/skills/solidjs-v2-reviewer/SKILL.md) |
| 提高 TypeScript、TSX 的可读性 | [solidjs-code-readability](.agents/skills/solidjs-code-readability/SKILL.md) |
| 放置新模块、调整目录或导入边界 | [solidjs-project-structure](.agents/skills/solidjs-project-structure/SKILL.md) |
| 修改编译、开发服务器或 CSS 处理 | [rspack-best-practices](.agents/skills/rspack-best-practices/SKILL.md) |
| 应用或审查编辑杂志风 | [editorial-magazine-style](.agents/skills/editorial-magazine-style/SKILL.md) |
| 验证页面和浏览器交互 | [webapp-testing](.agents/skills/webapp-testing/SKILL.md) |

构建性能问题按症状读取 [分包](.agents/skills/rspack-split-chunks/SKILL.md)、[构建追踪](.agents/skills/rspack-tracing/SKILL.md) 或 [Rsdoctor 分析](.agents/skills/rsdoctor-analysis/SKILL.md) 技能。

## 目录与实现

- `src/main.tsx` 挂载应用，`src/App.tsx` 负责根布局与 Provider。页面入口位于 `src/pages/`，在 `src/router/router.ts` 注册。新增页面沿用动态导入，并保留首页、关于页和未匹配路由的行为。
- 业务组件及其专用样式、类型放在所属的 `src/features/<功能名>/`。确有跨功能调用且接口与业务归属解耦时，再提取共享模块。
- 延续相邻代码的命名风格。让组件的主要渲染路径、事件和状态变化可直接追踪。组件调整时保留 SolidJS 的响应式读取时机，持续变化的 props 或 accessor 在 JSX 或响应式计算中读取。
- 用户可见文案通过 `useI18n().t(key)` 读取。在 `src/i18n/messages/` 为所有已支持语言补齐同一键。新增语言时在 `src/i18n/catalogs.ts` 注册，并沿用动态导入。
- 客户端环境变量从 `src/config/env.ts` 读取。新增公开配置时同步更新 Rspack 的注入清单、类型和 `.env.example`。只将可以公开的值写入客户端构建产物，系统变量优先于 `.env`。
- `src/styles.css` 是全局样式和 Tailwind 入口。工具类使用扫描器可识别的完整类名，项目级主题变量可放在该文件的 `@theme` 中。

## 编辑杂志风

任务指定编辑杂志风时，使用相应技能中的版式和组件规范。用暖米纸背景、墨黑衬线标题、无衬线正文、大留白和 1px 发丝线组织页面。陈玫色用于引号和选中标记。沿用真实内容和现有交互，检查长译文、窄屏换行、可见焦点和减少动效。需要添加主题间距令牌时，使用独立于 Tailwind 默认间距的名称。

## 验证

- 需要安装依赖时运行 `npm ci`。使用 `npm run dev` 启动开发服务器。
- 源码改动运行 `npm run typecheck`。构建、资源加载或样式入口改动运行 `npm run build`，其中已包含类型检查。用 `npm run preview` 验证生产产物。
- 根据改动验证受影响的用户路径。路由变更覆盖导航和直接访问或刷新子路由，语言变更覆盖按需加载和切换，视觉变更覆盖桌面、窄屏与键盘操作。
- 交付时列出实际运行的检查、结果和未验证项。纯文档改动检查路径、链接和命令与仓库实际配置一致。
