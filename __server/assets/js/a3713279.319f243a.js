"use strict";
exports.ids = ["629"];
exports.modules = {
89322(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  assets: () => (assets),
  contentTitle: () => (contentTitle),
  "default": () => (MDXContent),
  frontMatter: () => (frontMatter),
  metadata: () => (/* reexport default export from named module */ _site_docusaurus_docusaurus_plugin_content_docs_default_site_docs_deployment_md_a37_json__rspack_import_0),
  toc: () => (toc)
});
/* import */ var _site_docusaurus_docusaurus_plugin_content_docs_default_site_docs_deployment_md_a37_json__rspack_import_0 = __webpack_require__(94287);
/* import */ var react_jsx_runtime__rspack_import_1 = __webpack_require__(74848);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);


const frontMatter = {
	id: 'deployment',
	title: '部署指南',
	sidebar_position: 3
};
const contentTitle = '部署指南';

const assets = {

};



const toc = [{
  "value": "自动部署（推荐）",
  "id": "自动部署推荐",
  "level": 2
}, {
  "value": "手动部署到 gh-pages 分支",
  "id": "手动部署到-gh-pages-分支",
  "level": 2
}];
function _createMdxContent(props) {
  const _components = {
    admonition: "admonition",
    code: "code",
    h1: "h1",
    h2: "h2",
    header: "header",
    li: "li",
    ol: "ol",
    p: "p",
    pre: "pre",
    strong: "strong",
    ...(0,_mdx_js_react__rspack_import_2/* .useMDXComponents */.R)(),
    ...props.components
  };
  return (0,react_jsx_runtime__rspack_import_1.jsxs)(react_jsx_runtime__rspack_import_1.Fragment, {
    children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.header, {
      children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.h1, {
        id: "部署指南",
        children: "部署指南"
      })
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.p, {
      children: ["本仓库已配置 GitHub Actions，推送到 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "main"
      }), " 分支后会自动构建并发布到 GitHub Pages。"]
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.h2, {
      id: "自动部署推荐",
      children: "自动部署（推荐）"
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.ol, {
      children: ["\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: ["在 GitHub 上创建仓库 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "divib-cc/divib-cc.github.io"
        }), "，并将本目录推送到 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "main"
        }), " 分支。"]
      }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: ["打开仓库 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "Settings → Pages → Build and deployment"
        }), "，将 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "Source"
        }), " 设为 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "GitHub Actions"
        }), "。"]
      }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: ["推送任意提交到 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "main"
        }), "（或在 Actions 页手动触发 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "Deploy to GitHub Pages"
        }), "）。"]
      }), "\n"]
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.p, {
      children: ["工作流文件为 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: ".github/workflows/deploy.yml"
      }), "，它会执行 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "npm ci"
      }), "、", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "npm run build"
      }), "，并将 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "build/"
      }), " 目录发布到 Pages。"]
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.h2, {
      id: "手动部署到-gh-pages-分支",
      children: "手动部署到 gh-pages 分支"
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.p, {
      children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "npm run deploy"
      }), " 已通过 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "cross-env"
      }), " 预设 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "GIT_USER=divib-cc"
      }), "，无需再手动设置环境变量，直接执行即可："]
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.pre, {
      children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        className: "language-bash",
        children: "npm run deploy\n"
      })
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.p, {
      children: ["该命令会构建站点并将 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "build/"
      }), " 推送到 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "gh-pages"
      }), " 分支（HTTPS 推送使用本机 Git 凭据）。若改用 SSH 密钥，可执行 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "USE_SSH=true npm run deploy"
      }), "（需覆盖预设的 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "GIT_USER"
      }), " 或使用 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "cross-env USE_SSH=true docusaurus deploy"
      }), "）。"]
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.p, {
      children: ["使用此方式时，需在仓库 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
        children: "Settings → Pages"
      }), " 中将 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
        children: "Source"
      }), " 设为 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
        children: "Deploy from a branch"
      }), "，分支选择 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "gh-pages"
      }), "、目录选择 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "/ (root)"
      }), "。若当前 Source 为 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
        children: "GitHub Actions"
      }), "，则直接 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "git push origin main"
      }), " 即可，无需执行 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "npm run deploy"
      }), "。"]
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.admonition, {
      type: "tip",
      children: (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.p, {
        children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "static/.nojekyll"
        }), " 会在构建时复制到 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "build/.nojekyll"
        }), "，避免 GitHub Pages 的 Jekyll 处理影响 Docusaurus 的静态资源路径。"]
      })
    })]
  });
}
function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = {
    ...(0,_mdx_js_react__rspack_import_2/* .useMDXComponents */.R)(),
    ...props.components
  };
  return MDXLayout ? (0,react_jsx_runtime__rspack_import_1.jsx)(MDXLayout, {
    ...props,
    children: (0,react_jsx_runtime__rspack_import_1.jsx)(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}



},
28453(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  R: () => (useMDXComponents),
  x: () => (MDXProvider)
});
/* import */ var react__rspack_import_0 = __webpack_require__(96540);
/**
 * @import {MDXComponents} from 'mdx/types.js'
 * @import {Component, ReactElement, ReactNode} from 'react'
 */

/**
 * @callback MergeComponents
 *   Custom merge function.
 * @param {Readonly<MDXComponents>} currentComponents
 *   Current components from the context.
 * @returns {MDXComponents}
 *   Additional components.
 *
 * @typedef Props
 *   Configuration for `MDXProvider`.
 * @property {ReactNode | null | undefined} [children]
 *   Children (optional).
 * @property {Readonly<MDXComponents> | MergeComponents | null | undefined} [components]
 *   Additional components to use or a function that creates them (optional).
 * @property {boolean | null | undefined} [disableParentContext=false]
 *   Turn off outer component context (default: `false`).
 */



/** @type {Readonly<MDXComponents>} */
const emptyComponents = {}

const MDXContext = react__rspack_import_0.createContext(emptyComponents)

/**
 * Get current components from the MDX Context.
 *
 * @param {Readonly<MDXComponents> | MergeComponents | null | undefined} [components]
 *   Additional components to use or a function that creates them (optional).
 * @returns {MDXComponents}
 *   Current components.
 */
function useMDXComponents(components) {
  const contextComponents = react__rspack_import_0.useContext(MDXContext)

  // Memoize to avoid unnecessary top-level context changes
  return react__rspack_import_0.useMemo(
    function () {
      // Custom merge via a function prop
      if (typeof components === 'function') {
        return components(contextComponents)
      }

      return {...contextComponents, ...components}
    },
    [contextComponents, components]
  )
}

/**
 * Provider for MDX context.
 *
 * @param {Readonly<Props>} properties
 *   Properties.
 * @returns {ReactElement}
 *   Element.
 * @satisfies {Component}
 */
function MDXProvider(properties) {
  /** @type {Readonly<MDXComponents>} */
  let allComponents

  if (properties.disableParentContext) {
    allComponents =
      typeof properties.components === 'function'
        ? properties.components(emptyComponents)
        : properties.components || emptyComponents
  } else {
    allComponents = useMDXComponents(properties.components)
  }

  return react__rspack_import_0.createElement(
    MDXContext.Provider,
    {value: allComponents},
    properties.children
  )
}


},
94287(module) {
module.exports = JSON.parse('{"id":"deployment","title":"部署指南","description":"本仓库已配置 GitHub Actions，推送到 main 分支后会自动构建并发布到 GitHub Pages。","source":"@site/docs/deployment.md","sourceDirName":".","slug":"/deployment","permalink":"/docs/deployment","draft":false,"unlisted":false,"editUrl":"https://github.com/divib-cc/divib-cc.github.io/tree/main/docs/deployment.md","tags":[],"version":"current","sidebarPosition":3,"frontMatter":{"id":"deployment","title":"部署指南","sidebar_position":3},"sidebar":"docsSidebar","previous":{"title":"站点配置","permalink":"/docs/configuration"},"next":{"title":"印刷工具箱","permalink":"/docs/prepress-tools"}}')

},

};
;