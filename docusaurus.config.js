// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'divib-cc',
  tagline: '文档、笔记与开源项目展示',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // 生产环境地址：GitHub Pages 用户站点
  url: 'https://divib-cc.github.io',
  // 用户站点（<username>.github.io）的 baseUrl 为根路径 '/'
  baseUrl: '/',

  // GitHub Pages 部署配置
  organizationName: 'divib-cc',
  projectName: 'divib-cc.github.io',
  // 用户站点默认分支为 main，手动部署需显式指定产物分支
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',
  // GitHub Pages 对直接访问会补尾部斜杠，显式声明避免重定向与相对链接问题
  trailingSlash: true,

  // 中文站点
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl:
            'https://github.com/divib-cc/divib-cc.github.io/tree/main/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/divib-cc/divib-cc.github.io/tree/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: ['./src/css/custom.css', './src/css/prepress.css'],
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'divib-cc',
        hideOnScroll: false,
        logo: {
          alt: 'divib-cc Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docsSidebar',
            position: 'left',
            label: '文档',
          },
          {
            type: 'dropdown',
            label: '印刷工具',
            position: 'left',
            items: [
              {to: '/tools', label: '工具总览'},
              {to: '/tools/pdf-compose', label: 'PDF 拼版编辑器'},
              {to: '/tools/label-extract', label: '标签内容提取'},
              {to: '/tools/banding-label', label: '创口贴标注'},
              {to: '/tools/cylinder-calc', label: '齿数计算器'},
              {to: '/tools/seamless-pattern', label: '无缝花纹计算'},
              {to: '/tools/pantone', label: '潘通色卡'},
            ],
          },
          {to: '/blog', label: '博客', position: 'left'},
          {
            href: 'https://github.com/divib-cc',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: '文档',
            items: [
              {
                label: '快速开始',
                to: '/docs/intro',
              },
              {
                label: '站点配置',
                to: '/docs/configuration',
              },
              {
                label: '部署指南',
                to: '/docs/deployment',
              },
            ],
          },
          {
            title: '印刷工具',
            items: [
              {
                label: 'PDF 拼版',
                to: '/tools/pdf-compose',
              },
              {
                label: '标签提取',
                to: '/tools/label-extract',
              },
              {
                label: '创口贴标注',
                to: '/tools/banding-label',
              },
              {
                label: '潘通色卡',
                to: '/tools/pantone',
              },
              {
                label: '全部工具',
                to: '/tools',
              },
            ],
          },
          {
            title: '更多',
            items: [
              {
                label: '博客',
                to: '/blog',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/divib-cc',
              },
              {
                label: 'GitHub Pages',
                href: 'https://pages.github.com/',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} divib-cc. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'json', 'yaml', 'diff'],
      },
    }),
};

export default config;
