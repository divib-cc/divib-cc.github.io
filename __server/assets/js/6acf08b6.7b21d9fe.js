"use strict";
exports.ids = ["224"];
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
31678(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  Oc: () => (DIRECTION_LABELS),
  Zx: () => (DEFAULT_BLEED_RANGE),
  zU: () => (getCylinderRolls)
});
const MIN_TEETH = 60;
const MAX_TEETH = 140;
/** One cylinder tooth pitch in millimetres. */ const TOOTH_PITCH_MM = 3.175;
const DEFAULT_BLEED_RANGE = {
    min: 0,
    max: 3.5
};
const DEFAULT_COMPOSE_BLEED = (/* unused pure expression or super */ null && ([
    3,
    0,
    1,
    0
]));
const MAX_COMPOSE_FILES = 6;
const MAX_MULTIPLIER_RESULT = 320;
const DIRECTION_LABELS = {
    top: '向上出纸',
    right: '向右出纸',
    bottom: '向下出纸',
    left: '向左出纸'
};
/** Existing cylinder inventory: tooth count and number of colour stations (根数). */ const EXISTING_CYLINDERS = [
    {
        teeth: 64,
        rolls: 4
    },
    {
        teeth: 65,
        rolls: 4
    },
    {
        teeth: 66,
        rolls: 5
    },
    {
        teeth: 69,
        rolls: 5
    },
    {
        teeth: 71,
        rolls: 6
    },
    {
        teeth: 72,
        rolls: 1
    },
    {
        teeth: 73,
        rolls: 4
    },
    {
        teeth: 74,
        rolls: 4
    },
    {
        teeth: 75,
        rolls: 5
    },
    {
        teeth: 77,
        rolls: 5
    },
    {
        teeth: 78,
        rolls: 7
    },
    {
        teeth: 82,
        rolls: 4
    },
    {
        teeth: 83,
        rolls: 6
    },
    {
        teeth: 84,
        rolls: 4
    },
    {
        teeth: 85,
        rolls: 6
    },
    {
        teeth: 86,
        rolls: 6
    },
    {
        teeth: 87,
        rolls: 4
    },
    {
        teeth: 88,
        rolls: 4
    },
    {
        teeth: 89,
        rolls: 5
    },
    {
        teeth: 90,
        rolls: 5
    },
    {
        teeth: 92,
        rolls: 5
    },
    {
        teeth: 96,
        rolls: 4
    },
    {
        teeth: 97,
        rolls: 6
    },
    {
        teeth: 125,
        rolls: 6
    }
];
const CYLINDER_BY_TEETH = new Map(EXISTING_CYLINDERS.map((c)=>[
        c.teeth,
        c.rolls
    ]));
function getCylinderRolls(teeth) {
    return CYLINDER_BY_TEETH.get(teeth);
}


},
90464(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  V: () => (findClosestMultipliers)
});
/* import */ var _constants__rspack_import_0 = __webpack_require__(31678);

/**
 * Find integer multipliers (n1, n2) such that x*n1 and y*n2 are both
 * < maxResult and closest to each other.
 */ function findClosestMultipliers(x, y, maxResult = (/* inlined export .MAX_MULTIPLIER_RESULT */320)) {
    if (!Number.isFinite(x) || !Number.isFinite(y) || x <= 0 || y <= 0) {
        return null;
    }
    const limitX = Math.floor(maxResult / x);
    const limitY = Math.floor(maxResult / y);
    if (limitX < 1 || limitY < 1) return null;
    let bestDiff = Infinity;
    let multiplierX = 1;
    let multiplierY = 1;
    for(let n1 = 1; n1 <= limitX; n1 += 1){
        const productX = x * n1;
        for(let n2 = 1; n2 <= limitY; n2 += 1){
            const diff = Math.abs(productX - y * n2);
            if (diff < bestDiff) {
                bestDiff = diff;
                multiplierX = n1;
                multiplierY = n2;
            }
        }
    }
    const productX = x * multiplierX;
    const productY = y * multiplierY;
    const percentage = productX / productY;
    return {
        x,
        y,
        multiplierX,
        multiplierY,
        productX,
        productY,
        percentage,
        verification: y * percentage * multiplierY,
        difference: bestDiff,
        value: productX / multiplierY
    };
}


},
74794(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (SeamlessPatternPage)
});
/* import */ var react_jsx_runtime__rspack_import_0 = __webpack_require__(74848);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var _features_prepress_components_ToolsLayout__rspack_import_2 = __webpack_require__(17686);
/* import */ var _features_prepress_domain_constants__rspack_import_3 = __webpack_require__(31678);
/* import */ var _features_prepress_domain_multiplier__rspack_import_4 = __webpack_require__(90464);





const DEFAULTS = {
    x: 19.05,
    y: 23.713
};
function SeamlessPatternPage() {
    const [x, setX] = react__rspack_import_1.useState(DEFAULTS.x);
    const [y, setY] = react__rspack_import_1.useState(DEFAULTS.y);
    const [result, setResult] = react__rspack_import_1.useState(()=>(0,_features_prepress_domain_multiplier__rspack_import_4/* .findClosestMultipliers */.V)(DEFAULTS.x, DEFAULTS.y));
    const [error, setError] = react__rspack_import_1.useState(null);
    const calculate = (nextX, nextY)=>{
        setX(nextX);
        setY(nextY);
        const computed = (0,_features_prepress_domain_multiplier__rspack_import_4/* .findClosestMultipliers */.V)(nextX, nextY);
        setResult(computed);
        setError(computed ? null : `请输入大于 0 且小于 ${(/* inlined export .MAX_MULTIPLIER_RESULT */320)} 的数字`);
    };
    const reset = ()=>{
        setX(DEFAULTS.x);
        setY(DEFAULTS.y);
        setResult((0,_features_prepress_domain_multiplier__rspack_import_4/* .findClosestMultipliers */.V)(DEFAULTS.x, DEFAULTS.y));
        setError(null);
    };
    const rows = result ? [
        [
            '数字 x',
            x
        ],
        [
            '数字 y',
            y
        ],
        [
            'x 的倍数 n₁',
            result.multiplierX
        ],
        [
            'y 的倍数 n₂',
            result.multiplierY
        ],
        [
            'x × n₁',
            result.productX.toFixed(4)
        ],
        [
            'y × n₂',
            result.productY.toFixed(4)
        ],
        [
            '长度差 |x·n₁ − y·n₂|',
            result.difference.toFixed(4)
        ],
        [
            '百分比 p',
            result.percentage.toFixed(5)
        ],
        [
            '换算结果 (x·n₁)/n₂',
            result.value.toFixed(5)
        ]
    ] : [];
    return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_features_prepress_components_ToolsLayout__rspack_import_2/* ["default"] */.A, {
        title: "无缝花纹计算",
        description: "寻找两个尺寸在 320 以内最接近的整数倍数组合，用于无缝接花与缩放比例校准",
        children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
            className: "pp-layout",
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                    className: "pp-panel",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("h3", {
                            className: "pp-panel-title",
                            children: "输入参数"
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                            className: "pp-field",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("label", {
                                    children: "第一个数字 x"
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("input", {
                                    className: "pp-input",
                                    type: "number",
                                    step: "any",
                                    value: x,
                                    onChange: (e)=>calculate(Number(e.target.value), y)
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                            className: "pp-field",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("label", {
                                    children: "第二个数字 y"
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("input", {
                                    className: "pp-input",
                                    type: "number",
                                    step: "any",
                                    value: y,
                                    onChange: (e)=>calculate(x, Number(e.target.value))
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                            className: "pp-toolbar",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("button", {
                                    type: "button",
                                    className: "button button--primary button--sm",
                                    onClick: ()=>calculate(x, y),
                                    children: "重新计算"
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("button", {
                                    type: "button",
                                    className: "button button--outline button--primary button--sm",
                                    onClick: reset,
                                    children: "重置"
                                })
                            ]
                        }),
                        error && /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                            className: "pp-note is-error",
                            style: {
                                marginTop: '0.75rem'
                            },
                            children: error
                        })
                    ]
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("section", {
                    children: [
                        result ? /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)(react_jsx_runtime__rspack_import_0.Fragment, {
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                    className: "pp-stat-grid",
                                    style: {
                                        marginBottom: '1rem'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                            className: "pp-stat",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                                    className: "pp-stat-label",
                                                    children: "x 的倍数 n₁"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                                    className: "pp-stat-value",
                                                    children: result.multiplierX
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                            className: "pp-stat",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                                    className: "pp-stat-label",
                                                    children: "y 的倍数 n₂"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                                    className: "pp-stat-value",
                                                    children: result.multiplierY
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                            className: "pp-stat",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                                    className: "pp-stat-label",
                                                    children: "百分比 p"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                                    className: "pp-stat-value",
                                                    children: [
                                                        (result.percentage * 100).toFixed(4),
                                                        "%"
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                            className: "pp-stat",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                                    className: "pp-stat-label",
                                                    children: "最小长度差"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                                    className: "pp-stat-value",
                                                    children: result.difference.toFixed(4)
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                    className: "pp-panel",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("h3", {
                                            className: "pp-panel-title",
                                            children: "计算结果"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                            className: "pp-table-wrap",
                                            children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("table", {
                                                className: "pp-table",
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("thead", {
                                                        children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("tr", {
                                                            children: [
                                                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("th", {
                                                                    children: "项目"
                                                                }),
                                                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("th", {
                                                                    children: "值"
                                                                })
                                                            ]
                                                        })
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("tbody", {
                                                        children: rows.map(([label, value])=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("tr", {
                                                                children: [
                                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                                        children: label
                                                                    }),
                                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                                        children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("strong", {
                                                                            children: value
                                                                        })
                                                                    })
                                                                ]
                                                            }, label))
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                            className: `pp-note ${Math.abs(result.verification - result.productX) < 1e-6 ? 'is-success' : 'is-warning'}`,
                                            style: {
                                                marginTop: '0.75rem'
                                            },
                                            children: [
                                                "验证公式：y \xd7 p \xd7 n₂ = ",
                                                result.verification.toFixed(4),
                                                "，x \xd7 n₁ = ",
                                                result.productX.toFixed(4),
                                                Math.abs(result.verification - result.productX) < 1e-6 ? ' — 验证通过' : ' — 存在误差'
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }) : /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                            className: "pp-panel pp-empty",
                            children: error ?? '输入参数后自动计算'
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                            className: "pp-note",
                            style: {
                                marginTop: '1rem'
                            },
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("strong", {
                                    children: "算法说明："
                                }),
                                "枚举 n₁ ≤ ⌊",
                                (/* inlined export .MAX_MULTIPLIER_RESULT */320),
                                "/x⌋、n₂ ≤ ⌊",
                                (/* inlined export .MAX_MULTIPLIER_RESULT */320),
                                "/y⌋， 取使 |x\xb7n₁ − y\xb7n₂| 最小的组合，再计算 p = (x\xb7n₁)/(y\xb7n₂)。计算在输入变化时即时完成，无需等待。"
                            ]
                        })
                    ]
                })
            ]
        })
    });
}


},

};
;