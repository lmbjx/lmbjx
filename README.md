# 少儿趣味小课堂（18 款画画与闯关小游戏）

纯原生 HTML / CSS / JavaScript 打造，零外部依赖、完全支持离线运行，适配手机触屏与电脑端浏览器（含较老版本 Windows Chrome）。

## 文件说明

- `offline-play.html`：**单文件离线版**，把样式和代码全部内联在一个文件里，双击即可用浏览器直接玩，无需联网或安装任何环境。
- `index.html`、`styles.css`、`app.js`：标准前端三文件源码，适合二次修改或直接托管到任意静态网站平台。
- `server.js`、`package.json`：零依赖 Node.js 静态服务器，适合本地开发或部署到服务器/容器平台。

## 使用方式

### 方式 1：零配置直接打开（最简单）
解压后直接双击 `offline-play.html`（或 `index.html`），用浏览器打开即可游玩。

### 方式 2：部署到静态托管平台
直接将解压后的文件夹上传到以下任意平台即可上线：
- Vercel / Netlify / Cloudflare Pages
- GitHub Pages / Gitee Pages
- 任意 Nginx / Apache / 对象存储静态托管（入口文件为 `index.html`）

### 方式 3：使用 Node.js 本地或服务器运行
需要 Node.js 18+（推荐 Node.js 22）：

```bash
npm start
```

默认运行在 `http://localhost:8080`，可通过环境变量修改端口：

```bash
PORT=3000 npm start
```
