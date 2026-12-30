"use strict";
exports.ids = ["846"];
exports.modules = {
93239(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  assets: () => (assets),
  contentTitle: () => (contentTitle),
  "default": () => (MDXContent),
  frontMatter: () => (frontMatter),
  metadata: () => (/* reexport default export from named module */ _site_docusaurus_docusaurus_plugin_content_docs_default_site_docs_prepress_tools_md_1d7_json__rspack_import_0),
  toc: () => (toc)
});
/* import */ var _site_docusaurus_docusaurus_plugin_content_docs_default_site_docs_prepress_tools_md_1d7_json__rspack_import_0 = __webpack_require__(11695);
/* import */ var react_jsx_runtime__rspack_import_1 = __webpack_require__(74848);
/* import */ var _mdx_js_react__rspack_import_2 = __webpack_require__(28453);


const frontMatter = {
	id: 'prepress-tools',
	title: '印刷工具箱',
	sidebar_position: 4
};
const contentTitle = '印刷工具箱';

const assets = {

};



const toc = [{
  "value": "功能一览",
  "id": "功能一览",
  "level": 2
}, {
  "value": "重构后的代码分层",
  "id": "重构后的代码分层",
  "level": 2
}, {
  "value": "相比原项目的主要优化",
  "id": "相比原项目的主要优化",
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
    ol: "ol",
    p: "p",
    pre: "pre",
    strong: "strong",
    table: "table",
    tbody: "tbody",
    td: "td",
    th: "th",
    thead: "thead",
    tr: "tr",
    ...(0,_mdx_js_react__rspack_import_2/* .useMDXComponents */.R)(),
    ...props.components
  };
  return (0,react_jsx_runtime__rspack_import_1.jsxs)(react_jsx_runtime__rspack_import_1.Fragment, {
    children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.header, {
      children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.h1, {
        id: "印刷工具箱",
        children: "印刷工具箱"
      })
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.p, {
      children: ["本站内置的印刷 prepress 工具集由本地 React + pdf-lib 应用重构迁移而来，全部在浏览器端处理，文件不上传服务器。入口为 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.a, {
        href: "/tools",
        children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "/tools"
        })
      }), "。"]
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.h2, {
      id: "功能一览",
      children: "功能一览"
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.table, {
      children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.thead, {
        children: (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.tr, {
          children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.th, {
            children: "工具"
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.th, {
            children: "路径"
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.th, {
            children: "说明"
          })]
        })
      }), (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.tbody, {
        children: [(0,react_jsx_runtime__rspack_import_1.jsxs)(_components.tr, {
          children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: "PDF 拼版编辑器"
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
              children: "/tools/pdf-compose"
            })
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: "多 PDF 横向拼版、纵向重复、拖拽排序、单页/整版预览与下载"
          })]
        }), (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.tr, {
          children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: "标签内容提取"
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
              children: "/tools/label-extract"
            })
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: "自动提取每页标签内容，等比缩放适配 148.5×105mm，预览数量并下载合并/逐张 PDF"
          })]
        }), (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.tr, {
          children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: "创口贴标注"
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
              children: "/tools/banding-label"
            })
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: "按画板高度匹配 60–140 齿版筒，输出带出血、黑标、尺寸、齿数的 PDF"
          })]
        }), (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.tr, {
          children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: "齿数计算器"
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
              children: "/tools/cylinder-calc"
            })
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: "按间距区间、高度与根数筛选候选版筒"
          })]
        }), (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.tr, {
          children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: "无缝花纹计算"
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
              children: "/tools/seamless-pattern"
            })
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: "在 320 以内寻找最接近的整数倍数组合与缩放百分比"
          })]
        }), (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.tr, {
          children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: "潘通色卡"
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
              children: "/tools/pantone"
            })
          }), (0,react_jsx_runtime__rspack_import_1.jsx)(_components.td, {
            children: "解析 Adobe ACB 色库，支持搜索、卡片/列表视图、全屏与复制色值"
          })]
        })]
      })]
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.h2, {
      id: "重构后的代码分层",
      children: "重构后的代码分层"
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.pre, {
      children: (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
        children: "src/features/prepress/\n├── domain/         纯领域模型与计算（无 UI 依赖）\n│   ├── types.ts          TrimBox / BleedMm / SpotColor / CylinderInfo / ComposeItem …\n│   ├── constants.ts      齿距 3.175mm、现有版筒库存、默认参数\n│   ├── cylinder.ts       版筒候选计算与最优匹配\n│   ├── multiplier.ts     最接近倍数计算\n│   └── labelExtract.ts   标签纸张尺寸与等比缩放布局\n├── pdf/            PDF 引擎（按需动态加载 pdf-lib / fontkit / pdf.js / jszip）\n│   ├── units.ts          毫米↔点换算、颜色转换、文本截断\n│   ├── document.ts       字体缓存、裁切框读取、Blob 下载\n│   ├── annotations.ts    统一的标注绘制原语（消除原项目重复实现）\n│   ├── directionArrowPath.ts  提取出的出纸箭头 SVG 路径\n│   ├── compose.ts        横向拼版与单页扩展\n│   ├── banding.ts        单页版筒标注\n│   └── labelExtract.ts   基于 pdf.js 的标签区域检测与 148.5×105mm 矢量裁剪\n├── pantone/        ACB 解析与单例缓存\n├── hooks/          Blob URL 生命周期管理、色库懒加载\n└── components/     通用 UI（上传、方向选择、专色选择、预览、布局）\n"
      })
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.h2, {
      id: "相比原项目的主要优化",
      children: "相比原项目的主要优化"
    }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.ol, {
      children: ["\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "消除重复模块"
        }), "：原 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "pdfTool.ts"
        }), " 与 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "pdfUtils.ts"
        }), " 重复定义 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "drawLinesT"
        }), " / ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "drawLinesL"
        }), " 及居中计算，现统一为 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "annotations.ts"
        }), " 中的一套绘制原语。"]
      }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "单向依赖与纯领域层"
        }), "：领域模型不再混入 Ant Design 的 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "UploadFile"
        }), " / ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "RcFile"
        }), " 类型，PDF 引擎不再反向依赖状态 store。"]
      }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "修复副作用与内存泄漏"
        }), "：以 React 局部状态 + 防抖自动预览替代 HOX 全局 store 的连锁 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "useEffect"
        }), "；Blob URL 在替换与卸载时自动 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "revokeObjectURL"
        }), "。"]
      }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "修复几何与索引问题"
        }), "：统一使用裁切框（TrimBox）作为拼版与标注基准，修正多文件拼版时 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "pageInfos"
        }), " 与 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "pdfInfos"
        }), " 的索引错位，单页标注改为单次坐标变换而非跨文档复制 + ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "translateContent"
        }), "。"]
      }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "按需加载"
        }), "：", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "pdf-lib"
        }), "、", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "@pdf-lib/fontkit"
        }), " 仅在浏览器端动态导入；9.3 MB 中文字体与 Pantone 色库均按需拉取并缓存，避免阻塞站点首屏。"]
      }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "补全功能"
        }), "：创口贴标注页新增 PDF 下载按钮（原项目仅有预览）；拼版页支持交互调整横纵间距与左移/右移排序。"]
      }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "Docusaurus 原生样式"
        }), "：使用 Infima 设计变量实现浅色/深色主题，无额外 UI 框架依赖。"]
      }), "\n", (0,react_jsx_runtime__rspack_import_1.jsxs)(_components.li, {
        children: [(0,react_jsx_runtime__rspack_import_1.jsx)(_components.strong, {
          children: "标签内容提取"
        }), "：用 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "pdf.js"
        }), " 解析文本、图片与矢量路径坐标，按锚点自动定位每页标签块，过滤订单说明；再通过 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "pdf-lib"
        }), " 的 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "embedPage"
        }), " 裁剪框矢量嵌入，等比缩放居中放入 148.5×105mm 页面，输出 ", (0,react_jsx_runtime__rspack_import_1.jsx)(_components.code, {
          children: "<原名>_<数量>张.pdf"
        }), " 与仅含逐张 PDF 的 ZIP，全程无栅格化。"]
      }), "\n"]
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
11695(module) {
module.exports = JSON.parse('{"id":"prepress-tools","title":"印刷工具箱","description":"本站内置的印刷 prepress 工具集由本地 React + pdf-lib 应用重构迁移而来，全部在浏览器端处理，文件不上传服务器。入口为 /tools。","source":"@site/docs/prepress-tools.md","sourceDirName":".","slug":"/prepress-tools","permalink":"/docs/prepress-tools","draft":false,"unlisted":false,"editUrl":"https://github.com/divib-cc/divib-cc.github.io/tree/main/docs/prepress-tools.md","tags":[],"version":"current","sidebarPosition":4,"frontMatter":{"id":"prepress-tools","title":"印刷工具箱","sidebar_position":4},"sidebar":"docsSidebar","previous":{"title":"部署指南","permalink":"/docs/deployment"}}')

},

};
;