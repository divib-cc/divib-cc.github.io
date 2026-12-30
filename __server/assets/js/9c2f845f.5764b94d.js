"use strict";
exports.ids = ["147"];
exports.modules = {
17686(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  A: () => (ToolsLayout)
});
/* import */ var react_jsx_runtime__rspack_import_0 = __webpack_require__(74848);
/* import */ var _docusaurus_Link__rspack_import_1 = __webpack_require__(95310);
/* import */ var _theme_Layout__rspack_import_2 = __webpack_require__(78328);
/* import */ var react__rspack_import_3 = __webpack_require__(96540);




const TOOL_TABS = [
    {
        to: '/tools',
        label: '总览'
    },
    {
        to: '/tools/pdf-compose',
        label: 'PDF 拼版'
    },
    {
        to: '/tools/label-extract',
        label: '标签提取'
    },
    {
        to: '/tools/banding-label',
        label: '创口贴标注'
    },
    {
        to: '/tools/cylinder-calc',
        label: '齿数计算'
    },
    {
        to: '/tools/seamless-pattern',
        label: '无缝花纹'
    },
    {
        to: '/tools/pantone',
        label: '潘通色卡'
    }
];
function ToolsLayout({ title, description, children }) {
    return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_theme_Layout__rspack_import_2/* ["default"] */.A, {
        title: title,
        description: description,
        wrapperClassName: "pp-layout-wrapper",
        children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
            className: "pp-shell",
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("nav", {
                    className: "pp-toolbar pp-tabs",
                    "aria-label": "印刷工具导航",
                    children: TOOL_TABS.map((tab)=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_docusaurus_Link__rspack_import_1/* ["default"] */.A, {
                            to: tab.to,
                            className: "button button--sm button--outline button--primary",
                            children: tab.label
                        }, tab.to))
                }),
                children
            ]
        })
    });
}


},
96524(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (ToolsIndexPage)
});
/* import */ var react_jsx_runtime__rspack_import_0 = __webpack_require__(74848);
/* import */ var _docusaurus_Link__rspack_import_1 = __webpack_require__(95310);
/* import */ var react__rspack_import_2 = __webpack_require__(96540);
/* import */ var _features_prepress_components_ToolsLayout__rspack_import_3 = __webpack_require__(17686);




const TOOLS = [
    {
        to: '/tools/pdf-compose',
        title: 'PDF 拼版编辑器',
        desc: '多文件横向拼版、纵向重复、拖拽排序，自动生成尺寸/出血标注、追标与专色标记。',
        icon: '📐'
    },
    {
        to: '/tools/label-extract',
        title: '标签内容提取',
        desc: '自动提取 PDF 每页标签内容，等比缩放适配 148.5×105mm，预览数量并打包下载逐张 PDF。',
        icon: '🏷️'
    },
    {
        to: '/tools/banding-label',
        title: '创口贴标注',
        desc: '按画板高度自动匹配 60–140 齿版筒，实时预览带出血、黑标、齿数信息的成品 PDF。',
        icon: '🩹'
    },
    {
        to: '/tools/cylinder-calc',
        title: '齿数计算器',
        desc: '按间距区间、产品高度与现有色站根数筛选全部可用版筒参数。',
        icon: '⚙️'
    },
    {
        to: '/tools/seamless-pattern',
        title: '无缝花纹计算',
        desc: '在 320 以内寻找两个尺寸最接近的整数倍数，计算缩放百分比与换算值。',
        icon: '🧮'
    },
    {
        to: '/tools/pantone',
        title: '潘通色卡',
        desc: '本地解析 Pantone Solid Coated 2024 V5 色库，搜索、预览、全屏查看与复制色值。',
        icon: '🎨'
    }
];
function ToolsIndexPage() {
    return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)(_features_prepress_components_ToolsLayout__rspack_import_3/* ["default"] */.A, {
        title: "印刷工具箱",
        description: "全部在浏览器本地处理，PDF 文件不上传服务器",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                className: "pp-item-grid",
                children: TOOLS.map((tool)=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)(_docusaurus_Link__rspack_import_1/* ["default"] */.A, {
                        to: tool.to,
                        className: "pp-panel",
                        style: {
                            textDecoration: 'none',
                            color: 'inherit'
                        },
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                style: {
                                    fontSize: '1.8rem',
                                    marginBottom: '0.4rem'
                                },
                                children: tool.icon
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("h3", {
                                style: {
                                    margin: '0 0 0.4rem',
                                    fontSize: '1.05rem'
                                },
                                children: tool.title
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("p", {
                                style: {
                                    margin: 0,
                                    fontSize: '0.85rem',
                                    color: 'var(--ifm-color-emphasis-700)'
                                },
                                children: tool.desc
                            })
                        ]
                    }, tool.to))
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                className: "pp-note",
                children: [
                    "所有 PDF 解析、拼版与标注均通过 ",
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("code", {
                        children: "pdf-lib"
                    }),
                    " / ",
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("code", {
                        children: "pdf.js"
                    }),
                    " 在浏览器端完成； 中文字体通过 CDN 镜像按需加载，潘通色库本地解析。"
                ]
            })
        ]
    });
}


},

};
;