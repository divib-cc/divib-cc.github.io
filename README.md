# divib-cc.github.io

基于 [Docusaurus 3](https://docusaurus.io/) 构建的静态站点，部署目标为 **https://divib-cc.github.io**。

## 本地开发

```bash
npm install
npm start
```

开发服务器默认运行在 `http://localhost:3000`。

## 构建与预览

```bash
npm run build
npm run serve
```

静态产物位于 `build/`。

## 目录结构

- `docusaurus.config.js`：站点地址、导航、页脚与主题配置
- `sidebars.js`：文档侧边栏配置
- `docs/`：文档内容（Markdown / MDX）
- `blog/`：博客文章与作者、标签定义
- `src/pages/`：首页等独立页面
- `src/css/custom.css`：主题配色
- `static/`：静态资源（含 `.nojekyll`）
- `.github/workflows/deploy.yml`：GitHub Pages 自动部署工作流

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages。需在仓库 **Settings → Pages → Build and deployment** 中将 Source 设为 **GitHub Actions**。

也可手动执行 `npm run deploy` 推送到 `gh-pages` 分支（需将 Pages Source 设为该分支）。

详细步骤见 `docs/deployment.md`。
