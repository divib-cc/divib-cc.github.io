exports.ids = ["823"];
exports.modules = {
33552(module) {
// Exports
module.exports = {
	"features": `features_t9lD`,
	"featureCol": `featureCol_P0tX`,
	"card": `card_L8bV`,
	"iconWrap": `iconWrap_Xr6B`,
	"title": `title_iMVk`,
	"description": `description_ynef`
};


},
86830(module) {
// Exports
module.exports = {
	"heroBanner": `heroBanner_qdFl`,
	"heroGlow": `heroGlow_CLW8`,
	"container": `container_bfhl`,
	"badge": `badge__JoJ`,
	"buttons": `buttons_AeoN`,
	"outlineButton": `outlineButton_zwli`,
	"toolsSection": `toolsSection_lLH3`,
	"toolsHeading": `toolsHeading_tBr8`,
	"toolCard": `toolCard_A6Ir`,
	"toolIcon": `toolIcon_woJ_`
};


},
90834(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.d(__webpack_exports__, {
  A: () => (HomepageFeatures)
});
/* import */ var react_jsx_runtime__rspack_import_0 = __webpack_require__(74848);
/* import */ var clsx__rspack_import_3 = __webpack_require__(34164);
/* import */ var _theme_Heading__rspack_import_1 = __webpack_require__(72072);
/* import */ var _styles_module_css__rspack_import_2 = __webpack_require__(33552);
/* import */ var _styles_module_css__rspack_import_2_default = /*#__PURE__*/__webpack_require__.n(_styles_module_css__rspack_import_2);




const DocsIcon = ()=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("svg", {
        viewBox: "0 0 48 48",
        fill: "none",
        role: "img",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("rect", {
                x: "9",
                y: "6",
                width: "30",
                height: "36",
                rx: "4",
                stroke: "currentColor",
                strokeWidth: "2.5"
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("path", {
                d: "M16 16h16M16 24h16M16 32h10",
                stroke: "currentColor",
                strokeWidth: "2.5",
                strokeLinecap: "round"
            })
        ]
    });
const BlogIcon = ()=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("svg", {
        viewBox: "0 0 48 48",
        fill: "none",
        role: "img",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("rect", {
                x: "7",
                y: "9",
                width: "34",
                height: "30",
                rx: "4",
                stroke: "currentColor",
                strokeWidth: "2.5"
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("path", {
                d: "M7 18h34M14 13h2M20 13h2",
                stroke: "currentColor",
                strokeWidth: "2.5",
                strokeLinecap: "round"
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("path", {
                d: "M14 25h20M14 32h13",
                stroke: "currentColor",
                strokeWidth: "2.5",
                strokeLinecap: "round"
            })
        ]
    });
const CodeIcon = ()=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("svg", {
        viewBox: "0 0 48 48",
        fill: "none",
        role: "img",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("path", {
            d: "M17 14L8 24l9 10M31 14l9 10-9 10M27 10l-6 28",
            stroke: "currentColor",
            strokeWidth: "2.5",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        })
    });
const FeatureList = [
    {
        title: '结构清晰的文档',
        Icon: DocsIcon,
        description: '使用 Markdown / MDX 编写指南与笔记，自动生成侧边栏、目录和搜索索引。'
    },
    {
        title: '持续更新的博客',
        Icon: BlogIcon,
        description: '记录项目进展、发布说明与技术总结，自动生成 RSS / Atom 订阅源。'
    },
    {
        title: '开源与自动化',
        Icon: CodeIcon,
        description: '源码托管在 GitHub，推送到 main 分支即可由 Actions 自动构建并发布。'
    }
];
function Feature({ Icon, title, description }) {
    return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
        className: (0,clsx__rspack_import_3/* ["default"] */.A)('col col--4', (_styles_module_css__rspack_import_2_default().featureCol)),
        children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
            className: (_styles_module_css__rspack_import_2_default().card),
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                    className: (_styles_module_css__rspack_import_2_default().iconWrap),
                    children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(Icon, {})
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_theme_Heading__rspack_import_1/* ["default"] */.A, {
                    as: "h3",
                    className: (_styles_module_css__rspack_import_2_default().title),
                    children: title
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("p", {
                    className: (_styles_module_css__rspack_import_2_default().description),
                    children: description
                })
            ]
        })
    });
}
function HomepageFeatures() {
    return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("section", {
        className: (_styles_module_css__rspack_import_2_default().features),
        children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
            className: "container",
            children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                className: "row",
                children: FeatureList.map((props, idx)=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(Feature, {
                        ...props
                    }, idx))
            })
        })
    });
}


},
37176(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Home)
});
/* import */ var react_jsx_runtime__rspack_import_0 = __webpack_require__(74848);
/* import */ var clsx__rspack_import_7 = __webpack_require__(34164);
/* import */ var _docusaurus_Link__rspack_import_1 = __webpack_require__(95310);
/* import */ var _docusaurus_useDocusaurusContext__rspack_import_2 = __webpack_require__(10898);
/* import */ var _theme_Layout__rspack_import_3 = __webpack_require__(78328);
/* import */ var _site_src_components_HomepageFeatures__rspack_import_4 = __webpack_require__(90834);
/* import */ var _theme_Heading__rspack_import_5 = __webpack_require__(72072);
/* import */ var _index_module_css__rspack_import_6 = __webpack_require__(86830);
/* import */ var _index_module_css__rspack_import_6_default = /*#__PURE__*/__webpack_require__.n(_index_module_css__rspack_import_6);








function HomepageHeader() {
    const { siteConfig } = (0,_docusaurus_useDocusaurusContext__rspack_import_2/* ["default"] */.A)();
    return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("header", {
        className: (0,clsx__rspack_import_7/* ["default"] */.A)('hero hero--primary', (_index_module_css__rspack_import_6_default().heroBanner)),
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                className: (_index_module_css__rspack_import_6_default().heroGlow),
                "aria-hidden": "true"
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                className: "container",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("span", {
                        className: (_index_module_css__rspack_import_6_default().badge),
                        children: "Docusaurus \xb7 GitHub Pages"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_theme_Heading__rspack_import_5/* ["default"] */.A, {
                        as: "h1",
                        className: "hero__title",
                        children: siteConfig.title
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("p", {
                        className: "hero__subtitle",
                        children: siteConfig.tagline
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                        className: (_index_module_css__rspack_import_6_default().buttons),
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_docusaurus_Link__rspack_import_1/* ["default"] */.A, {
                                className: "button button--secondary button--lg",
                                to: "/tools",
                                children: "打开印刷工具箱"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_docusaurus_Link__rspack_import_1/* ["default"] */.A, {
                                className: (0,clsx__rspack_import_7/* ["default"] */.A)('button button--outline button--lg', (_index_module_css__rspack_import_6_default().outlineButton)),
                                to: "/docs/intro",
                                children: "阅读文档"
                            })
                        ]
                    })
                ]
            })
        ]
    });
}
function Home() {
    const { siteConfig } = (0,_docusaurus_useDocusaurusContext__rspack_import_2/* ["default"] */.A)();
    return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)(_theme_Layout__rspack_import_3/* ["default"] */.A, {
        title: siteConfig.title,
        description: "divib-cc 的文档、笔记与开源项目展示站点",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(HomepageHeader, {}),
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("main", {
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_site_src_components_HomepageFeatures__rspack_import_4/* ["default"] */.A, {}),
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("section", {
                        className: (_index_module_css__rspack_import_6_default().toolsSection),
                        children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                            className: "container",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                    className: (_index_module_css__rspack_import_6_default().toolsHeading),
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_theme_Heading__rspack_import_5/* ["default"] */.A, {
                                            as: "h2",
                                            children: "印刷工具箱"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("p", {
                                            children: "从 PDF 拼版、版筒匹配到 Pantone 色卡，全部在浏览器本地完成"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                    className: "row",
                                    children: [
                                        {
                                            to: '/tools/pdf-compose',
                                            icon: '📐',
                                            title: 'PDF 拼版编辑器',
                                            desc: '多文件横向拼版与纵向重复，自动标注尺寸、出血与专色'
                                        },
                                        {
                                            to: '/tools/banding-label',
                                            icon: '🩹',
                                            title: '创口贴标注',
                                            desc: '自动匹配 60–140 齿版筒并生成黑标与齿数信息'
                                        },
                                        {
                                            to: '/tools/cylinder-calc',
                                            icon: '⚙️',
                                            title: '齿数计算器',
                                            desc: '按间距区间与产品高度筛选可用版筒'
                                        },
                                        {
                                            to: '/tools/seamless-pattern',
                                            icon: '🧮',
                                            title: '无缝花纹计算',
                                            desc: '寻找最接近的整数倍数与缩放百分比'
                                        },
                                        {
                                            to: '/tools/pantone',
                                            icon: '🎨',
                                            title: '潘通色卡',
                                            desc: '本地解析 Pantone Solid Coated 2024 V5 色库'
                                        }
                                    ].map((item)=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                            className: "col col--4",
                                            style: {
                                                marginBottom: '1rem'
                                            },
                                            children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)(_docusaurus_Link__rspack_import_1/* ["default"] */.A, {
                                                to: item.to,
                                                className: (_index_module_css__rspack_import_6_default().toolCard),
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("span", {
                                                        className: (_index_module_css__rspack_import_6_default().toolIcon),
                                                        children: item.icon
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_theme_Heading__rspack_import_5/* ["default"] */.A, {
                                                        as: "h3",
                                                        children: item.title
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("p", {
                                                        children: item.desc
                                                    })
                                                ]
                                            })
                                        }, item.to))
                                })
                            ]
                        })
                    })
                ]
            })
        ]
    });
}


},

};
;