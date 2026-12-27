---
id: deployment
title: 部署指南
sidebar_position: 3
---

# 部署指南

本仓库已配置 GitHub Actions，推送到 `main` 分支后会自动构建并发布到 GitHub Pages。

## 自动部署（推荐）

1. 在 GitHub 上创建仓库 `divib-cc/divib-cc.github.io`，并将本目录推送到 `main` 分支。
2. 打开仓库 **Settings → Pages → Build and deployment**，将 **Source** 设为 **GitHub Actions**。
3. 推送任意提交到 `main`（或在 Actions 页手动触发 `Deploy to GitHub Pages`）。

工作流文件为 `.github/workflows/deploy.yml`，它会执行 `npm ci`、`npm run build`，并将 `build/` 目录发布到 Pages。

## 手动部署到 gh-pages 分支

如果希望使用 `gh-pages` 分支而不是 GitHub Actions，可在本地执行：

```bash
# 使用 SSH
USE_SSH=true npm run deploy

# 使用 HTTPS（需要个人访问令牌）
GIT_USER=<你的 GitHub 用户名> npm run deploy
```

此时需在仓库 **Settings → Pages** 中将 **Source** 设为 **Deploy from a branch**，分支选择 `gh-pages`、目录选择 `/ (root)`。

:::tip
`static/.nojekyll` 会在构建时复制到 `build/.nojekyll`，避免 GitHub Pages 的 Jekyll 处理影响 Docusaurus 的静态资源路径。
:::
