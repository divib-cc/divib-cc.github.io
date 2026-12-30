"use strict";
exports.ids = ["708"];
exports.modules = {
84505(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  assets: () => (assets),
  contentTitle: () => (contentTitle),
  "default": () => (MDXContent),
  frontMatter: () => (frontMatter),
  metadata: () => (/* reexport default export from named module */ _site_docusaurus_docusaurus_plugin_content_docs_default_site_docs_intro_mdx_f84_json__rspack_import_0),
  toc: () => (toc)
});
/* import */ var _site_docusaurus_docusaurus_plugin_content_docs_default_site_docs_intro_mdx_f84_json__rspack_import_0 = __webpack_require__(16819);
/* import */ var react_jsx_runtime__rspack_import_1 = __webpack_require__(74848);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);


const frontMatter = {
	id: 'intro',
	title: '快速开始',
	sidebar_position: 1
};
const contentTitle = '欢迎来到 divib-cc';

const assets = {

};



const toc = [{
  "value": "站点内容",
  "id": "站点内容",
  "level": 2
}, {
  "value": "本地开发",
  "id": "本地开发",
  "level": 2
}, {
  "value": "构建站点",
  "id": "构建站点",
  "level": 2
}];
function _createMdxContent(props) {
  const _components = {
    a: "a",
    code: "code",
    h1: "h1",
    h2: "h2",
    header: "header",
    li: "li",
    p: "p",
    pre: "pre",
    strong: "strong",
    ul: "ul",
    ...(0,_mdx_js_react__rspack_import_2/* .useMDXComponents */.R)(),
    ...props.components
  };
  return (0,react_jsx_runtime__rspack_import_1.jsxs)(react_jsx_runtime__rspack_import_1.Fragment, {
    children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.header, {
      children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.h1, {
        id: "欢迎来到-divib-cc",
        children: "欢迎来到 divib-cc"
      })
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.p, {
      children: ["本站是基于 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.a, {
        href: "https://docusaurus.io/",
        children: "Docusaurus"
      }), " 搭建的静态站点，托管在 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.a, {
        href: "https://pages.github.com/",
        children: "GitHub Pages"
      }), "，访问地址为 **", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.a, {
        href: "https://divib-cc.github.io**%E3%80%82",
        children: "https://divib-cc.github.io**。"
      })]
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.h2, {
      id: "站点内容",
      children: "站点内容"
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.ul, {
      children: ["\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "文档"
        }), "：记录项目说明、使用指南与技术笔记，位于 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "docs/"
        }), " 目录。"]
      }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "博客"
        }), "：发布更新日志与文章，位于 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "blog/"
        }), " 目录。"]
      }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "首页"
        }), "：由 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "src/pages/index.js"
        }), " 渲染，可在 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "src/css/custom.css"
        }), " 中调整主题配色。"]
      }), "\n"]
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.h2, {
      id: "本地开发",
      children: "本地开发"
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.pre, {
      children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        className: "language-bash",
        children: "npm install\nnpm start\n"
      })
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.p, {
      children: ["启动后浏览器会打开 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "http://localhost:3000"
      }), "，修改文件即可实时预览。"]
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.h2, {
      id: "构建站点",
      children: "构建站点"
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.pre, {
      children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        className: "language-bash",
        children: "npm run build\n"
      })
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.p, {
      children: ["构建产物输出到 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "build/"
      }), " 目录，可使用 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "npm run serve"
      }), " 在本地查看生产版本。"]
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.p, {
      children: ["接下来可以阅读 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.a, {
        href: "/docs/configuration",
        children: "站点配置"
      }), " 和 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.a, {
        href: "/docs/deployment",
        children: "部署指南"
      }), "。"]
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
16819(module) {
module.exports = JSON.parse('{"id":"intro","title":"快速开始","description":"本站是基于 Docusaurus 搭建的静态站点，托管在 GitHub Pages，访问地址为 https://divib-cc.github.io。","source":"@site/docs/intro.mdx","sourceDirName":".","slug":"/intro","permalink":"/docs/intro","draft":false,"unlisted":false,"editUrl":"https://github.com/divib-cc/divib-cc.github.io/tree/main/docs/intro.mdx","tags":[],"version":"current","sidebarPosition":1,"frontMatter":{"id":"intro","title":"快速开始","sidebar_position":1},"sidebar":"docsSidebar","next":{"title":"站点配置","permalink":"/docs/configuration"}}')

},

};
;