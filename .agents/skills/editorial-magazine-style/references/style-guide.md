# 编辑杂志风版式与组件规范

## 色彩与表面

| 令牌 | 色值 | 用途 |
| --- | --- | --- |
| `--color-ink` | `#1c1c1c` | 标题、正文、描边和反色区块的底色 |
| `--color-paper` | `#f9f8f6` | 默认画布，也是墨黑区块中的文字颜色 |
| `--color-graphite` | `#6b7280` | 次要文字、日期、题注与辅助说明 |
| `--color-mauve` | `#816d70` | 引号与选中标记，合计最多占一屏的 2% |

发丝线使用 1px、`rgba(28, 28, 28, 0.1)`。悬停时可加深至墨黑 40%。用墨黑 60% 和 40% 建立文字层次，同时检查实际对比度。低对比度的 40% 墨黑适合装饰性细节，仍需阅读的题注或辅助文字采用石墨色。页脚、引文或行动区确有反色需求时使用墨黑表面与纸色文字。卡片、按钮、输入框、图片使用直角。画面依靠留白和细线分隔，无阴影、渐变、背景图案或装饰几何。

## 字体

衬线栈使用 `Georgia, "Times New Roman", "Songti SC", SimSun, serif`，供标题、引文与数字使用。无衬线栈使用 `Inter, system-ui, -apple-system, sans-serif`，供正文、导航、按钮与标签使用。已有本地字体可沿用，检查实际中文字形与拉丁数字的回退表现。斜体用于副标题与引文。

| 令牌 | 字体 | 字重 | 字号 | 行高 | 字距 |
| --- | --- | --- | --- | --- | --- |
| `--text-display` | 衬线 | 400 | 72px | 1.05 | -0.02em |
| `--text-heading-lg` | 衬线 | 400 | 48px | 1.1 | -0.02em |
| `--text-heading` | 衬线 | 400 | 36px | 1.2 | -0.01em |
| `--text-subheading` | 衬线 | 400 | 28px | 1.3 | 默认 |
| `--text-body-lg` | 无衬线 | 400 | 16px | 1.7 | 默认 |
| `--text-body` | 无衬线 | 400 | 14px | 1.7 | 默认 |
| `--text-label` | 无衬线 | 500 | 12px | 1.4 | 0.2em |

标签中有大小写的文字使用大写。大标题允许按断点或用 `clamp()` 在 36–72px 之间调整，保持衬线和字号级差。标题与引文保留正常换行，按钮、导航和标签遇到较长译文时允许换行或换行排列。

## 间距与排版

- 8px 基础单位。常用间距为 8、16、24、32、48、64、96、128 和 160px。
- 主容器最大宽度 1200px，水平居中，移动端内边距 24px，桌面 48px。宽屏内部为 8 栏，栏间距 48px。正文采用单栏或双栏，实际阅读宽度约 34em。
- Hero 适用于已有主视觉的页面。文字与图像按 45:55 分配扣除栏间距后的空间，窄屏将文字和图像按阅读顺序堆叠。图片采用低饱和暖调摄影、满幅裁切。裁切时检查人物面部或静物焦点。必要的图示用墨黑细线框，页面依据内容决定是否需要图片。
- 区块间距 96–128px。卡片顶部留 24px，紧邻的控件或文字间距从 8px 起步。最后检查窄屏上的行宽、触控目标和横向溢出。

## 组件与状态

| 组件 | 外观 | 交互 |
| --- | --- | --- |
| 反色主按钮 | 墨黑填充、纸色文字、1px 墨黑边框、16px 32px 内边距，使用标签字级 | 悬停时纸色底与墨黑文字，过渡 200ms。键盘焦点使用 2px 墨黑轮廓，偏移 2px。禁用状态保持可读并停止悬停反馈。 |
| 下划线文字链接 | 无填充和边框，使用标签字级 | 1px 当前色下划线，静止时 `scaleX(0)`、原点在右。悬停将原点移到左并展开至 `scaleX(1)`，500ms、`cubic-bezier(0.16, 1, 0.3, 1)`。键盘焦点用 2px 轮廓，隐藏动效下划线。 |
| 发丝线卡片 | 顶部是 1px 墨黑 10% 边线，顶部留白 24px，透明背景 | 悬停时边线加深至 40%，500ms。若卡片已有摄影，可在裁切框内将图片放大到 1.02 倍，600ms。 |
| 栏目标签 | 12px 石墨色，字距 0.2em。前置 24px × 1px 墨黑线，线与文字间距 12px | 横线只作视觉分隔，保留有意义的栏目名。 |
| 引文 | 28–36px 斜体衬线，行高 1.3。左侧 2px 墨黑竖线，左右内边距 24px，上下间距 32px | 用 1.5 倍字号的陈玫色引号标记，保持引文正文墨黑。 |

用链接负责导航、按钮执行动作。选中导航可用细小的陈玫色下划线，配合 `aria-current="page"`。切换按钮保留 `aria-pressed`。对于 `prefers-reduced-motion: reduce`，停止图片缩放和下划线动画，保留最终状态与可见焦点。反色表面的焦点轮廓改用纸色，确保能从墨黑底辨认。

## 实现示例

- 杂志式 Hero 使用已有栏目名、主标题和导语。左栏用 12px 栏目标签、72px 衬线标题、16px 导语和真正指向下一步的反色按钮。右栏放已有或获准使用的暖调照片，保持满幅裁切、直角。
- 文章列表每项顶部留 24px，项目之间留 64px。宽屏左侧预留 48px 放可读的日期，右侧用 28px 衬线标题、14px 石墨色摘要。摘要可控制在约两行，标题和日期允许换行，窄屏可将日期移到标题之前。

这些示例按实际内容取用。主题改造可以只调整既有计数器、导航或普通正文的版式，避免为了展示组件添加虚构文章、日期或按钮。

### CSS 令牌起点

将令牌接入工程已有的主题或全局样式入口，组件通过变量引用。下面使用语义值表示间距。在 Tailwind CSS v4 工程用 `--editorial-space-*` 命名这些绝对像素令牌，避免把 `--spacing-8` 绑定到 8px 后改变现有 `p-8`、`gap-8` 等工具类的含义。

```css
:root {
  --color-ink: #1c1c1c;
  --color-paper: #f9f8f6;
  --color-graphite: #6b7280;
  --color-mauve: #816d70;
  --surface-paper: var(--color-paper);
  --surface-ink-band: var(--color-ink);
  --hairline: 1px solid rgb(28 28 28 / 10%);

  --font-serif: Georgia, "Times New Roman", "Songti SC", SimSun, serif;
  --font-sans: Inter, system-ui, -apple-system, sans-serif;

  --text-display: 72px;
  --leading-display: 1.05;
  --tracking-display: -0.02em;
  --text-heading-lg: 48px;
  --leading-heading-lg: 1.1;
  --tracking-heading-lg: -0.02em;
  --text-heading: 36px;
  --leading-heading: 1.2;
  --tracking-heading: -0.01em;
  --text-subheading: 28px;
  --leading-subheading: 1.3;
  --text-body-lg: 16px;
  --text-body: 14px;
  --leading-body: 1.7;
  --text-label: 12px;
  --leading-label: 1.4;
  --tracking-label: 0.2em;

  --editorial-space-8: 8px;
  --editorial-space-16: 16px;
  --editorial-space-24: 24px;
  --editorial-space-32: 32px;
  --editorial-space-48: 48px;
  --editorial-space-64: 64px;
  --editorial-space-96: 96px;
  --editorial-space-128: 128px;
  --editorial-space-160: 160px;

  --page-max-width: 1200px;
  --section-gap: var(--editorial-space-96);
  --card-padding: var(--editorial-space-24);
  --element-gap: var(--editorial-space-8);
}
```
