# 拆分项目代码模块

> **Workspace:** d:\code\trae\gsb\20260507_pr\label-00822-main-代码重构-1\TestM_2

---

## User
当前项目的代码全堆在一个文件里，状态、音频、SVG 绘制、雪花动画、装饰品管理混在一起，改一处得翻半天。在不影响现有功能的前提下按职责拆分成多个模块，使用原生 JavaScript 模块语法，不引入新包。

## Assistant
现在我来将 `app.js` 重写为一个精简的入口点，它将从模块中导入并连接事件监听器：

现在让我启动一个本地服务器，以验证 ES module 设置是否能在浏览器中正常工作（module 需要通过 HTTP 提供，而不是 `file://`）：

我来验证一下文件结构并再次检查代码：

所有模块文件已就位。让我对每个模块进行一次快速的健全性检查，以确保所有导入/导出都正确对齐：

所有的导入都与导出匹配。让我再确认一下 `index.html` 的 script 标签：

重构完成。原来的 906 行单文件 `app.js` 已经按职责拆分为 6 个独立模块，功能逻辑完全不变。以下是拆分后的模块结构：

| 文件 | 职责 | 导出 |
|---|---|---|
| `state.js` | 集中管理应用状态 | `default: state` |
| `toast.js` | Toast 提示系统 | `showToast` |
| `audio.js` | 音频初始化与控制 | `initAudio`, `toggleMusic` |
| `tree.js` | 三种风格圣诞树的 SVG 绘制 + 画布背景切换 | `drawTree`, `updateCanvasBackground` |
| `snow.js` | 雪花 Canvas 动画 | `startSnowAnimation`, `stopSnowAnimation` |
| `decorations.js` | 装饰品 CRUD 与拖拽渲染 | `addDecoration`, `removeDecoration`, `clearDecorations` |
| `app.js` | 入口文件，仅负责 import 和 DOM 事件绑定 | — |

关键改动点：

1. **`index.html:191`** — `<script>` 改为 `<script type="module">`，使浏览器支持 ES Module 的 `import/export` 语法。
2. **`app.js`** — 从 906 行缩减到 ~69 行，只保留事件监听和初始化调用，所有实现细节下沉到对应模块。
3. 所有模块通过 `import state from './state.js'` 共享同一个状态对象（ES Module 的单例语义保证引用一致），与原来所有函数读写同一个 `const state` 行为完全相同。

**注意事项**：由于使用了 ES Module，页面必须通过 HTTP 服务器访问（`file://` 协议下浏览器会因 CORS 拒绝加载模块）。Dockerfile 中已有的部署方式不受影响。

