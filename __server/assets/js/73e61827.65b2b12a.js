"use strict";
exports.ids = ["883"];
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
56897(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  e2: () => (computeCylinderTable),
  uT: () => (computeCylinderCandidates),
  wY: () => (findBestCylinder)
});
/* import */ var _constants__rspack_import_0 = __webpack_require__(31678);

const round3 = (n)=>Math.round(n * 1000) / 1000;
const EPSILON = 1e-6;
/**
 * Compute every cylinder in [MIN_TEETH, MAX_TEETH] whose spacing falls in the
 * requested range. Impressions = floor(plateLength / (height + minSpacing)).
 * Spacing = (plateLength - impressions * height) / impressions.
 */ function computeCylinderCandidates(heightMm, range) {
    if (!Number.isFinite(heightMm) || heightMm <= 0 || range.min < 0 || range.max < range.min) {
        return [];
    }
    const result = [];
    for(let teeth = (/* inlined export .MIN_TEETH */60); teeth <= (/* inlined export .MAX_TEETH */140); teeth += 1){
        const plateLength = teeth * (/* inlined export .TOOTH_PITCH_MM */3.175);
        const impressions = Math.floor(plateLength / (heightMm + range.min));
        if (impressions <= 0) continue;
        const spacing = (plateLength - impressions * heightMm) / impressions;
        if (spacing < range.min - EPSILON || spacing > range.max + EPSILON) continue;
        result.push({
            heightMm: round3(heightMm),
            teeth,
            impressions,
            spacingMm: round3(spacing),
            rolls: (0,_constants__rspack_import_0/* .getCylinderRolls */.zU)(teeth),
            plateLengthMm: round3(plateLength),
            unitHeightMm: round3(plateLength / impressions)
        });
    }
    return result;
}
/** Pick the candidate with the smallest spacing (least material waste). */ function findBestCylinder(heightMm, range) {
    const candidates = computeCylinderCandidates(heightMm, range);
    if (candidates.length === 0) return undefined;
    return candidates.reduce((best, current)=>current.spacingMm < best.spacingMm ? current : best);
}
/** Compute rows for the cylinder calculator, optionally filtered by colour stations. */ function computeCylinderTable(options) {
    const candidates = computeCylinderCandidates(options.heightMm, options);
    return options.minRolls ? candidates.filter((candidate)=>(candidate.rolls ?? 0) >= options.minRolls) : candidates;
}


},
21484(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  A4: () => (truncateToWidth),
  AP: () => (PT_PER_MM),
  E2: () => (hexToRgb),
  E6: () => (ptToMm),
  cH: () => (round3),
  uz: () => (mmToPt)
});
const PT_PER_MM = 72 / 25.4;
const mmToPt = (mm)=>mm * PT_PER_MM;
const ptToMm = (pt)=>Math.round(pt / PT_PER_MM * 1000) / 1000;
const round3 = (n)=>Math.round(n * 1000) / 1000;
/** Convert a #RRGGBB string to normalised [r, g, b] components for pdf-lib. */ function hexToRgb(hex) {
    const clean = hex.replace('#', '').trim();
    const full = clean.length === 3 ? clean.split('').map((c)=>c + c).join('') : clean;
    if (!/^[0-9a-fA-F]{6}$/.test(full)) return [
        0,
        0,
        0
    ];
    return [
        parseInt(full.slice(0, 2), 16) / 255,
        parseInt(full.slice(2, 4), 16) / 255,
        parseInt(full.slice(4, 6), 16) / 255
    ];
}
/** Truncate text so it fits within maxWidth using the given embedded font. */ function truncateToWidth(measure, text, maxWidth) {
    if (maxWidth <= 0) return '';
    if (measure(text) <= maxWidth) return text;
    const ellipsis = '…';
    const ellipsisWidth = measure(ellipsis);
    if (ellipsisWidth > maxWidth) return '';
    let acc = '';
    for (const char of text){
        if (measure(acc + char) + ellipsisWidth > maxWidth) break;
        acc += char;
    }
    return acc ? acc + ellipsis : ellipsis;
}


},
55284(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (CylinderCalcPage)
});
/* import */ var react_jsx_runtime__rspack_import_0 = __webpack_require__(74848);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var _features_prepress_components_ToolsLayout__rspack_import_2 = __webpack_require__(17686);
/* import */ var _features_prepress_domain_constants__rspack_import_3 = __webpack_require__(31678);
/* import */ var _features_prepress_domain_cylinder__rspack_import_4 = __webpack_require__(56897);
/* import */ var _features_prepress_pdf_units__rspack_import_5 = __webpack_require__(21484);






const COLUMNS = [
    [
        'teeth',
        '齿数'
    ],
    [
        'rolls',
        '根数'
    ],
    [
        'spacingMm',
        '间距(mm)'
    ],
    [
        'unitHeightMm',
        '高度+间距(mm)'
    ],
    [
        'impressions',
        '拼数'
    ],
    [
        'plateLengthMm',
        '版长(mm)'
    ]
];
function CylinderCalcPage() {
    const [min, setMin] = react__rspack_import_1.useState(0.05);
    const [max, setMax] = react__rspack_import_1.useState(3.5);
    const [height, setHeight] = react__rspack_import_1.useState(19);
    const [filterRolls, setFilterRolls] = react__rspack_import_1.useState(false);
    const [minRolls, setMinRolls] = react__rspack_import_1.useState(4);
    const [sortBy, setSortBy] = react__rspack_import_1.useState('teeth');
    const [asc, setAsc] = react__rspack_import_1.useState(true);
    const rows = react__rspack_import_1.useMemo(()=>(0,_features_prepress_domain_cylinder__rspack_import_4/* .computeCylinderTable */.e2)({
            min,
            max,
            heightMm: height,
            minRolls: filterRolls ? minRolls : undefined
        }), [
        min,
        max,
        height,
        filterRolls,
        minRolls
    ]);
    const sorted = react__rspack_import_1.useMemo(()=>[
            ...rows
        ].sort((a, b)=>{
            const diff = (a[sortBy] ?? 0) - (b[sortBy] ?? 0);
            return asc ? diff : -diff;
        }), [
        rows,
        sortBy,
        asc
    ]);
    return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)(_features_prepress_components_ToolsLayout__rspack_import_2/* ["default"] */.A, {
        title: "齿数计算器",
        description: `在 ${(/* inlined export .MIN_TEETH */60)}#–${(/* inlined export .MAX_TEETH */140)}# 范围内，按间距区间与产品高度计算可用版筒`,
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                className: "pp-panel",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("h3", {
                        className: "pp-panel-title",
                        children: "计算参数"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                        className: "pp-input-row",
                        style: {
                            flexWrap: 'wrap',
                            gap: '1rem'
                        },
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                className: "pp-field",
                                style: {
                                    marginBottom: 0
                                },
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("label", {
                                        children: "间距下限 (mm)"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("input", {
                                        className: "pp-input",
                                        type: "number",
                                        min: "0",
                                        step: "0.05",
                                        value: min,
                                        onChange: (e)=>setMin(Math.max(0, Number(e.target.value) || 0))
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                className: "pp-field",
                                style: {
                                    marginBottom: 0
                                },
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("label", {
                                        children: "间距上限 (mm)"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("input", {
                                        className: "pp-input",
                                        type: "number",
                                        min: "0",
                                        step: "0.05",
                                        value: max,
                                        onChange: (e)=>setMax(Math.max(0, Number(e.target.value) || 0))
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                className: "pp-field",
                                style: {
                                    marginBottom: 0
                                },
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("label", {
                                        children: "创可贴高度 (mm)"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("input", {
                                        className: "pp-input",
                                        type: "number",
                                        min: "1",
                                        step: "0.5",
                                        value: height,
                                        onChange: (e)=>setHeight(Math.max(1, Number(e.target.value) || 1))
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                className: "pp-field",
                                style: {
                                    marginBottom: 0
                                },
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("label", {
                                        children: "现有版筒筛选"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("label", {
                                        className: "pp-checkbox",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("input", {
                                                type: "checkbox",
                                                checked: filterRolls,
                                                onChange: (e)=>setFilterRolls(e.target.checked)
                                            }),
                                            "根数 ≥",
                                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("input", {
                                                className: "pp-input",
                                                type: "number",
                                                min: "1",
                                                max: "8",
                                                style: {
                                                    width: '3.5rem'
                                                },
                                                value: minRolls,
                                                disabled: !filterRolls,
                                                onChange: (e)=>setMinRolls(Math.max(1, Number(e.target.value) || 1))
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    }),
                    min > max && /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                        className: "pp-note is-warning",
                        style: {
                            marginTop: '0.75rem'
                        },
                        children: "间距下限不能大于上限"
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                className: "pp-panel",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("h3", {
                        className: "pp-panel-title",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("span", {
                                children: [
                                    "所有版筒 (",
                                    (/* inlined export .MIN_TEETH */60),
                                    "#–",
                                    (/* inlined export .MAX_TEETH */140),
                                    "#)"
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("span", {
                                className: "pp-chip",
                                children: [
                                    sorted.length,
                                    " 项"
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                        className: "pp-table-wrap",
                        style: {
                            maxHeight: 520
                        },
                        children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("table", {
                            className: "pp-table",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("thead", {
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("tr", {
                                        children: COLUMNS.map(([key, label])=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("th", {
                                                onClick: ()=>{
                                                    if (sortBy === key) setAsc(!asc);
                                                    else {
                                                        setSortBy(key);
                                                        setAsc(true);
                                                    }
                                                },
                                                children: [
                                                    label,
                                                    " ",
                                                    sortBy === key ? asc ? '▲' : '▼' : ''
                                                ]
                                            }, key))
                                    })
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("tbody", {
                                    children: [
                                        sorted.map((row)=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("tr", {
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                        children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("strong", {
                                                            children: row.teeth
                                                        })
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                        children: row.rolls ?? '-'
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                        children: (0,_features_prepress_pdf_units__rspack_import_5/* .round3 */.cH)(row.spacingMm)
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                        children: (0,_features_prepress_pdf_units__rspack_import_5/* .round3 */.cH)(row.unitHeightMm)
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                        children: row.impressions
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                        children: (0,_features_prepress_pdf_units__rspack_import_5/* .round3 */.cH)(row.plateLengthMm)
                                                    })
                                                ]
                                            }, row.teeth)),
                                        sorted.length === 0 && /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("tr", {
                                            children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                colSpan: COLUMNS.length,
                                                style: {
                                                    textAlign: 'center',
                                                    color: 'var(--ifm-color-emphasis-700)',
                                                    padding: '2rem'
                                                },
                                                children: "没有符合条件的版筒，请调整间距区间或高度"
                                            })
                                        })
                                    ]
                                })
                            ]
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                className: "pp-note",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("strong", {
                        children: "计算规则："
                    }),
                    "版长 = 齿数 \xd7 ",
                    (/* inlined export .TOOTH_PITCH_MM */3.175),
                    " mm；拼数 = ⌊版长 \xf7 (高度 + 间距下限)⌋； 间距 = (版长 − 拼数 \xd7 高度) \xf7 拼数；“根数”为该齿数现有版筒的色站数。"
                ]
            })
        ]
    });
}


},

};
;