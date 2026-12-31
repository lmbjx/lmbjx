# 少儿趣味小课堂（18 款画画与闯关小游戏）

纯原生 HTML / CSS / JavaScript + 本地原创 SVG 插画打造，零外部依赖、完全支持断网离线运行，适配手机触屏与电脑端浏览器（含较老版本 Windows Chrome）。

## 特色亮点

- **18 款 2～3 年级趣味项目**：8 款「画画乐园」创意工具 + 10 款「闯关游戏」口算/记忆/节奏/反应挑战，统一「本关 100% 完成才进下一关」机制。
- **绘本风插画界面**：戴贝雷帽的小橘猫品牌形象、浅天蓝云朵背景、18 个原创本地 SVG 游戏卡片、左侧 3:2 大舞台 + 右侧进度丘陵卡与画笔工具箱。
- **实用创作体验**：画板按笔画撤销（支持 `Ctrl/Cmd+Z`）、粗细/大小实时滑块、一键导出纯净无网格/无提示 PNG 画作、放大舞台（`Esc` 退出）、暂停恢复与规则积木弹窗。

## 文件说明

- `offline-play.html`：**单文件离线版**（已按顺序内联样式、`art.js` 与 `app.js`），双击即可用浏览器直接玩，无需联网或安装任何环境。
- `index.html`、`styles.css`、`art.js`、`app.js`：标准前端四文件源码，适合二次修改或直接托管到任意静态网站平台。
- `server.js`、`package.json`：零依赖 Node.js 静态服务器，适合本地开发或部署到服务器/容器平台。

## 使用方式

### 方式 1：断网零配置直接打开（最简单）
解压后直接双击 `offline-play.html`（或 `index.html`），用浏览器打开即可游玩。

### 方式 2：部署到静态托管平台
直接将项目文件上传到以下任意平台即可上线（入口文件为 `index.html`）：
- GitHub Pages / Gitee Pages
- Vercel / Netlify / Cloudflare Pages
- 任意 Nginx / Apache / 对象存储静态托管

### 方式 3：使用 Node.js 本地或服务器运行
需要 Node.js 18+（推荐 Node.js 22）：

```bash
npm start
```

默认运行在 `http://localhost:8080`，可通过环境变量修改端口：

```bash
PORT=3000 npm start
```
