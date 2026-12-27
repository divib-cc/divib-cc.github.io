---
id: configuration
title: 站点配置
sidebar_position: 2
---

# 站点配置

站点的主要配置集中在根目录的 `docusaurus.config.js`。

## 基础信息

| 字段 | 当前值 | 说明 |
| --- | --- | --- |
| `title` | `divib-cc` | 站点标题与导航栏标题 |
| `tagline` | `文档、笔记与开源项目展示` | 首页副标题 |
| `url` | `https://divib-cc.github.io` | 生产环境域名 |
| `baseUrl` | `/` | 用户站点使用根路径 |
| `organizationName` | `divib-cc` | GitHub 用户名或组织名 |
| `projectName` | `divib-cc.github.io` | 仓库名 |

## 主题配色

全局 CSS 变量定义在 `src/css/custom.css`，包含浅色与深色两套配色：

```css
:root {
  --ifm-color-primary: #2563eb;
}

[data-theme='dark'] {
  --ifm-color-primary: #60a5fa;
}
```

## 导航与页脚

在 `docusaurus.config.js` 的 `themeConfig.navbar.items` 与 `themeConfig.footer.links` 中增删导航项。新增文档后，`sidebars.js` 会自动根据 `docs/` 目录结构生成侧边栏。

## 语言

`i18n.defaultLocale` 已设为 `zh-Hans`，界面文案默认使用中文。如需增加其他语言，将目标语言加入 `locales` 并运行 `npm run write-translations`。
