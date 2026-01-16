# 银豹付（H5）

Vue2 + Vant 的手机端项目骨架。

## 开发

```bash
npm i
npm run serve
```

## 打包

```bash
npm run build
```

## 本地预览打包产物（dist）

> 不要直接双击打开 `dist/index.html`（默认资源路径是 `/`，会导致白屏）；用本地静态服务器打开即可。

```bash
npm run build
npm run preview:dist
```

浏览器访问：`http://localhost:4173/`

## 约定

- 主题色：`#00C853`（已在 `vue.config.js` 统一配置 Vant 按钮主题色）
- 警示色：`#F44337`
- UI 规范：卡片圆角统一 `4px`（使用 CSS 变量 `--yb-card-radius`）
- UI 规范：卡片与卡片间距统一 `10px`（使用 CSS 变量 `--yb-card-gap`）
- UI 规范：按钮圆角统一 `4px`
- 入口：`src/main.js`
- 路由：`src/router/index.js`
- 示例页面：`src/views/Home.vue`、`src/views/Profile.vue`
- 接口封装：`src/api/http.js`（可用 `VUE_APP_API_BASE` 配置后端地址）
