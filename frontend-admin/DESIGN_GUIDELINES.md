# 设计规范遵循说明

本文档说明项目如何遵循所有设计规范要求。

## 1. 关键原则

### 1.1 清晰可读
- ✅ **页面区域分隔**：Header、Main、Footer 使用白色背景和边框明确分隔
- ✅ **卡片视觉区分**：所有卡片使用 `border-2` 和 `shadow-md` 提供明显视觉层次
- ✅ **功能区域**：控制面板和主画布区域使用不同背景色和边框区分

### 1.2 一致性
- ✅ **颜色系统**：统一的圣诞主题色彩（红色、绿色、金色）定义在 `tailwind.config.js`
- ✅ **字体层级**：在 `index.css` 中定义了 H1/H2/H3/H4/Body/Small 的明确层级
- ✅ **图标风格**：统一使用 Lucide React 线性图标，保持风格一致
- ✅ **间距系统**：使用统一的间距系统（8px/16px/24px/32px/48px）定义在 Tailwind 配置中
- ✅ **命名规范**：组件、函数、变量使用一致的命名约定

### 1.3 工程可交付
- ✅ **构建产物**：清晰的 `dist/` 目录结构
- ✅ **代码分层**：组件按功能分类（layout/tree/ui/controls）
- ✅ **无临时文件**：`.gitignore` 正确配置，排除临时和构建文件

### 1.4 尊重用户指令
- ✅ 严格遵守用户要求的技术栈和功能需求

## 2. 视觉与排版规范

### 2.1 背景与视觉区分
- ✅ **功能区域分隔**：
  - Header: 白色背景 + 底部边框 + 阴影
  - Main: 浅灰色背景（slate-50）
  - Footer: 白色背景 + 顶部边框 + 阴影
  - Card: 白色背景 + 2px 边框 + 阴影
  - Canvas Area: 白色背景 + 2px 边框 + 大阴影
- ✅ **无紫色主背景**：项目使用 slate（灰色）和蓝色渐变，未使用紫色作为主背景

### 2.2 字体与图标
- ✅ **字体层级**（定义在 `index.css`）：
  - H1: `text-3xl font-bold leading-tight`
  - H2: `text-2xl font-bold leading-tight`
  - H3: `text-xl font-semibold leading-snug`
  - H4: `text-lg font-semibold leading-snug`
  - Body: `text-base leading-relaxed`
  - Small: `text-sm leading-normal`
- ✅ **图标统一**：所有图标使用 Lucide React，保持线性风格一致
- ✅ **图标颜色**：图标颜色与文案颜色保持一致

### 2.3 图片与媒体
- ✅ **音频资源**：使用有效的 Pixabay CDN 链接，并添加错误处理
- ✅ **SVG 图形**：所有图形使用内联 SVG，无外部图片依赖
- ✅ **无占位符**：所有资源都是可访问的真实资源

### 2.4 颜色使用规则
- ✅ **主背景色**：使用 slate-50（浅灰）和白色，避免高饱和度紫色
- ✅ **点缀色**：如需紫色，仅在小面积使用（如霓虹风格的装饰效果）

## 3. 链接与交互规范

### 3.1 链接规范
- ✅ **占位链接处理**：移除了 GitHub 占位链接（`https://github.com`），添加注释说明原因
- ✅ **功能链接**：音频链接是功能性资源，保留并添加错误处理

### 3.2 交互细节
- ✅ **按钮 Hover**：所有按钮有 `hover:` 状态和过渡动画
- ✅ **按钮 Active**：添加 `active:scale-[0.98]` 提供点击反馈
- ✅ **过渡动画**：统一使用 `transition-all duration-200 ease-in-out`
- ✅ **Focus 状态**：所有交互元素有 `focus-visible:ring` 提供键盘导航反馈
- ✅ **Loading 状态**：Button 组件支持 `isLoading` 属性，显示加载动画
- ✅ **Toast 提示**：所有操作都有 Toast 消息反馈

## 4. 间距系统

统一的间距系统（基于 8px 网格）：
- `spacing-xs`: 8px
- `spacing-sm`: 16px
- `spacing-md`: 24px
- `spacing-lg`: 32px
- `spacing-xl`: 48px

所有组件使用这些标准间距或 Tailwind 的等效值（如 `gap-2` = 8px, `gap-4` = 16px, `gap-6` = 24px）。

## 5. 代码质量

- ✅ **TypeScript**：严格的类型检查，无未使用变量
- ✅ **组件化**：清晰的组件分层和复用
- ✅ **注释**：关键逻辑有适当注释
- ✅ **错误处理**：音频加载等关键功能有错误处理
