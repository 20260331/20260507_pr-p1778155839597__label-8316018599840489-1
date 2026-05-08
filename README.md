# 交互式圣诞树

## 1 How to Run

### 重要说明
由于项目使用了 ES 模块（`import/export` 语法），**不能直接用 `file://` 协议打开 HTML 文件**，必须通过 HTTP 服务器访问。

### 本地开发
使用简单的 HTTP 服务器：
```bash
cd frontend-admin
# 使用 Python
python3 -m http.server 8000
# 或使用 Node.js
npx serve .
```
然后在浏览器中打开 http://localhost:8000。

### Docker 部署
1. 确保已安装 Docker 和 Docker Compose。
2. 在项目根目录运行以下命令：
   ```bash
   docker-compose up -d --build
   ```
3. 在浏览器中打开 http://localhost:8081。

## 2 Services

| 服务名称 | 端口 | 描述 |
|--------------|------|-------------|
| web          | 8081 | 托管静态 HTML/CSS/JS 应用的 Nginx 服务器 |

## 3 测试账号 (Test Accounts)

由于这是一个纯前端应用（原生 HTML/CSS/JavaScript），没有后端身份验证，因此不需要测试账号。所有功能在页面加载后立即可用。

## 4 题目内容 (Problem Content)

### 项目概述
设计并开发一个交互式电子圣诞树网页应用。该应用应包含以下核心功能：圣诞树主体图形显示、可自定义的装饰元素（如彩灯、星星、礼物盒等）、交互效果（如点击添加装饰、拖拽调整位置）、动画效果（如灯光闪烁、雪花飘落）。技术要求：使用HTML5 Canvas或SVG绘制基础图形，采用JavaScript实现交互逻辑和动画效果，使用CSS3实现响应式设计以适配不同设备屏幕尺寸。确保代码结构清晰，包含适当的注释，提供至少3种不同的圣诞树样式供用户选择，并添加背景音乐播放功能（可选）。最终交付物应包括完整的源代码文件、使用说明文档以及效果演示截图。


### 核心功能
- **3 种独特的圣诞树样式：**
  - **经典 (Classic)：** 使用矢量图形的传统绿色圣诞树。
  - **雪景 (Snowy)：** 柔和的圆润白色/蓝色圣诞树，营造冬日氛围。
  - **霓虹 (Neon)：** 赛博朋克风格的线框圣诞树，带有发光效果，使用青色、绿色和黄色的霓虹色彩。
- **交互式装饰：** 拖放装饰品、星星、礼物盒和彩灯到圣诞树上。
- **动画效果：**
  - 基于 HTML5 Canvas 的飘雪效果。
  - CSS3 动画实现闪烁灯光和浮动元素（三种风格使用统一的灯光闪烁效果）。
- **音频：** 背景音乐开关，播放《铃儿响叮当》（小提琴版本）。
- **响应式设计：** 完全自适应的布局，支持移动端和桌面端。

### 技术栈
- **前端技术：** 原生 HTML5 + CSS3 + JavaScript
- **图形绘制：** SVG（圣诞树） + HTML5 Canvas（雪花动画）
- **样式：** 原生 CSS（无框架依赖）
- **容器化：** Docker + Nginx

### 项目结构
```
项目根目录/
├── docker-compose.yml          # Docker Compose 配置文件
├── README.md                   # 项目说明文档
└── frontend-admin/             # 前端应用目录
    ├── index.html              # 主 HTML 文件（页面结构和布局）
    ├── styles.css              # 全局样式文件（原生 CSS，包含所有样式定义）
    ├── js/                     # JavaScript 模块目录（ES 模块化架构）
    │   ├── main.js             # 应用入口，事件绑定和初始化
    │   ├── state.js            # 状态管理模块
    │   ├── toast.js            # Toast 消息提示模块
    │   ├── audio.js            # 音频控制模块（背景音乐）
    │   ├── tree-renderer.js    # SVG 树绘制模块（三种样式）
    │   ├── snow-animation.js   # Canvas 雪花动画模块
    │   └── decorations.js      # 装饰品管理模块（添加、拖拽、删除）
    ├── Dockerfile              # Docker 构建文件（Nginx 服务）
    ├── DESIGN_GUIDELINES.md    # 设计指南文档
    └── screenshots/            # 应用效果截图目录
        ├── 截屏2026-01-24 17.33.31.png  # 应用效果截图
        ├── 截屏2026-01-24 17.35.07.png  # 应用效果截图
        └── 截屏2026-01-24 17.39.43.png  # 应用效果截图
```

### 文件说明
- **index.html**: 包含完整的页面 HTML 结构，使用 `<script type="module">` 引入 ES 模块入口
- **styles.css**: 包含所有 CSS 样式定义，使用原生 CSS 实现，无任何框架依赖
- **js/main.js**: 应用入口文件，负责 DOMContentLoaded 时的初始化和事件绑定
- **js/state.js**: 集中管理应用状态（样式、装饰、特效开关等）
- **js/toast.js**: Toast 消息提示系统
- **js/audio.js**: 背景音乐的初始化和播放控制
- **js/tree-renderer.js**: 三种风格（经典/雪景/霓虹）的 SVG 树绘制
- **js/snow-animation.js**: Canvas 粒子雪花动画
- **js/decorations.js**: 装饰品的创建、渲染、拖拽和删除逻辑
- **Dockerfile**: 使用 Nginx Alpine 镜像，复制静态文件和 js 模块目录到 Nginx 服务目录

### 效果演示

以下是应用运行效果截图：

#### 应用效果截图 1
![应用效果截图 1](screenshots/截屏2026-01-24%2017.33.31.png)
*应用运行效果展示*

#### 应用效果截图 2
![应用效果截图 2](screenshots/截屏2026-01-24%2017.35.07.png)
*应用运行效果展示*

#### 应用效果截图 3
![应用效果截图 3](screenshots/截屏2026-01-24%2017.39.43.png)
*应用运行效果展示*

> **注意**: 截图文件位于 `screenshots/` 目录中。更多截图请查看该目录。
