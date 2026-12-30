"use strict";
exports.ids = ["291"];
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
55203(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  v: () => (usePantoneColors)
});
/* import */ var _docusaurus_useBaseUrl__rspack_import_0 = __webpack_require__(66497);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var _pantone_cache__rspack_import_2 = __webpack_require__(38924);



/** Lazily load the Pantone library only when a component needs it. */ function usePantoneColors(enabled = true) {
    const url = (0,_docusaurus_useBaseUrl__rspack_import_0/* ["default"] */.Ay)('/pantone/Pantone Solid Coated 2024 V5.acb');
    const [state, setState] = (0,react__rspack_import_1.useState)({
        colors: [],
        loading: false,
        error: null
    });
    const reload = (0,react__rspack_import_1.useCallback)(()=>{
        setState((prev)=>({
                ...prev,
                loading: true,
                error: null
            }));
        (0,_pantone_cache__rspack_import_2/* .loadPantoneColors */.g)(url).then((colors)=>setState({
                colors,
                loading: false,
                error: null
            })).catch((error)=>setState({
                colors: [],
                loading: false,
                error: error instanceof Error ? error.message : '加载失败'
            }));
    }, [
        url
    ]);
    (0,react__rspack_import_1.useEffect)(()=>{
        if (enabled) reload();
    }, [
        enabled,
        reload
    ]);
    return {
        ...state,
        reload
    };
}


},
89348(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  S: () => (ACBParser)
});
const END_MARKER = [
    0x73,
    0x70,
    0x66,
    0x6c,
    0x73,
    0x70,
    0x6f,
    0x74
]; // "spflspot"
const clampByte = (value)=>Math.min(255, Math.max(0, Math.round(value)));
function rgbToHex(r, g, b) {
    return '#' + [
        r,
        g,
        b
    ].map((v)=>v.toString(16).padStart(2, '0')).join('');
}
/** Convert CIE-Lab (D65) to sRGB hex. */ function labToHex(L, a, b) {
    const epsilon = 0.008856;
    const kappa = 903.3;
    const fy = (L + 16) / 116;
    const fx = a / 500 + fy;
    const fz = fy - b / 200;
    const xr = fx ** 3 > epsilon ? fx ** 3 : (fx * 116 - 16) / kappa;
    const yr = L > kappa * epsilon ? fy ** 3 : L / kappa;
    const zr = fz ** 3 > epsilon ? fz ** 3 : (fz * 116 - 16) / kappa;
    const X = xr * 95.047 / 100;
    const Y = yr * 100.0 / 100;
    const Z = zr * 108.883 / 100;
    const linearR = X * 3.2404542 + Y * -1.5371385 + Z * -0.4985314;
    const linearG = X * -0.969266 + Y * 1.8760108 + Z * 0.041556;
    const linearB = X * 0.0556434 + Y * -0.2040259 + Z * 1.0572252;
    const gamma = (c)=>c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
    return rgbToHex(clampByte(gamma(linearR) * 255), clampByte(gamma(linearG) * 255), clampByte(gamma(linearB) * 255));
}
/** Parse an Adobe ACB (Pantone Solid Coated) color library. */ class ACBParser {
    view;
    buffer;
    pos = 154;
    utf16be = new TextDecoder('utf-16be');
    ascii = new TextDecoder('ascii');
    constructor(buffer){
        this.buffer = buffer;
        this.view = new DataView(buffer);
    }
    readUint8() {
        const value = this.view.getUint8(this.pos);
        this.pos += 1;
        return value;
    }
    readUint32BE() {
        const value = this.view.getUint32(this.pos, false);
        this.pos += 4;
        return value;
    }
    readBytes(length) {
        if (length < 0 || this.pos + length > this.buffer.byteLength) {
            throw new Error('ACB 文件数据截断');
        }
        const bytes = new Uint8Array(this.buffer, this.pos, length);
        this.pos += length;
        return bytes;
    }
    atEndMarker() {
        if (this.pos + END_MARKER.length >= this.buffer.byteLength) return true;
        return END_MARKER.every((byte, i)=>this.view.getUint8(this.pos + i) === byte);
    }
    parse() {
        const colors = [];
        while(this.pos < this.buffer.byteLength){
            if (this.atEndMarker()) break;
            const nameLength = this.readUint32BE();
            const name = this.utf16be.decode(this.readBytes(nameLength * 2));
            const id = this.ascii.decode(this.readBytes(6)).trim();
            const rawL = this.readUint8();
            const rawA = this.readUint8();
            const rawB = this.readUint8();
            const L = Math.round(rawL * (100 / 255) * 100) / 100;
            const a = rawA - 128;
            const b = rawB - 128;
            colors.push({
                id,
                name,
                L,
                a,
                b,
                hex: labToHex(L, a, b)
            });
        }
        return colors;
    }
}


},
38924(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  g: () => (loadPantoneColors)
});
/* import */ var _acb__rspack_import_0 = __webpack_require__(89348);

let cachedColors = null;
let pending = null;
/** Load and cache the Pantone Solid Coated library (single network request). */ function loadPantoneColors(url) {
    if (cachedColors) return Promise.resolve(cachedColors);
    if (pending) return pending;
    pending = (async ()=>{
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Pantone 色库加载失败 (${response.status})`);
        }
        const colors = new _acb__rspack_import_0/* .ACBParser */.S(await response.arrayBuffer()).parse();
        cachedColors = colors;
        return colors;
    })().catch((error)=>{
        pending = null; // allow retry
        throw error;
    });
    return pending;
}
/** Warm the cache without surfacing errors to the caller. */ function preloadPantoneColors(url) {
    loadPantoneColors(url).catch(()=>{});
}


},
97807(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (PantonePage)
});
/* import */ var react_jsx_runtime__rspack_import_0 = __webpack_require__(74848);
/* import */ var react__rspack_import_1 = __webpack_require__(96540);
/* import */ var _features_prepress_components_ToolsLayout__rspack_import_2 = __webpack_require__(17686);
/* import */ var _features_prepress_hooks_usePantoneColors__rspack_import_3 = __webpack_require__(55203);




function PantoneViewer() {
    const { colors, loading, error, reload } = (0,_features_prepress_hooks_usePantoneColors__rspack_import_3/* .usePantoneColors */.v)(true);
    const [query, setQuery] = react__rspack_import_1.useState('');
    const [view, setView] = react__rspack_import_1.useState('card');
    const [fullColor, setFullColor] = react__rspack_import_1.useState(null);
    const [copiedId, setCopiedId] = react__rspack_import_1.useState(null);
    const [limit, setLimit] = react__rspack_import_1.useState(240);
    const filtered = react__rspack_import_1.useMemo(()=>{
        const q = query.trim().toLowerCase();
        if (!q) return colors;
        return colors.filter((c)=>c.id.toLowerCase().includes(q) || c.name.toLowerCase().includes(q));
    }, [
        colors,
        query
    ]);
    const visible = filtered.slice(0, limit);
    const copy = async (hex, id)=>{
        try {
            await navigator.clipboard.writeText(hex);
            setCopiedId(id);
            window.setTimeout(()=>setCopiedId(null), 1500);
        } catch  {
        // Clipboard unavailable.
        }
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)(_features_prepress_components_ToolsLayout__rspack_import_2/* ["default"] */.A, {
        title: "潘通色卡",
        description: "Pantone Solid Coated 2024 V5 \xb7 本地解析 ACB 色库，展示 Lab 与 sRGB 预览色值",
        actions: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("span", {
            className: "pp-chip",
            children: [
                colors.length || '—',
                " 色"
            ]
        }),
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                className: "pp-panel",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                        className: "pp-toolbar",
                        style: {
                            justifyContent: 'space-between',
                            marginBottom: '0.75rem'
                        },
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("input", {
                                className: "pp-input",
                                style: {
                                    maxWidth: 340
                                },
                                placeholder: "搜索色号或名称…",
                                value: query,
                                onChange: (e)=>{
                                    setQuery(e.target.value);
                                    setLimit(240);
                                }
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                className: "pp-toolbar",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("button", {
                                        type: "button",
                                        className: `button button--sm ${view === 'card' ? 'button--primary' : 'button--outline button--primary'}`,
                                        onClick: ()=>setView('card'),
                                        children: "卡片视图"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("button", {
                                        type: "button",
                                        className: `button button--sm ${view === 'list' ? 'button--primary' : 'button--outline button--primary'}`,
                                        onClick: ()=>setView('list'),
                                        children: "列表视图"
                                    })
                                ]
                            })
                        ]
                    }),
                    loading && /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                        className: "pp-note",
                        children: "正在解析 Pantone 色库…"
                    }),
                    error && /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                        className: "pp-note is-error",
                        children: [
                            "加载失败：",
                            error,
                            ' ',
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("button", {
                                type: "button",
                                className: "button button--sm button--ghost",
                                onClick: reload,
                                children: "重试"
                            })
                        ]
                    }),
                    !loading && !error && /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)(react_jsx_runtime__rspack_import_0.Fragment, {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                style: {
                                    fontSize: '0.8rem',
                                    color: 'var(--ifm-color-emphasis-700)',
                                    marginBottom: '0.6rem'
                                },
                                children: [
                                    "匹配 ",
                                    filtered.length,
                                    " 个颜色，当前显示 ",
                                    visible.length,
                                    " 个"
                                ]
                            }),
                            view === 'card' ? /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                className: "pp-pantone-grid",
                                children: visible.map((color)=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                        className: "pp-pantone-card",
                                        onClick: ()=>setFullColor(color),
                                        title: "点击查看大图",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                                className: "pp-pantone-color",
                                                style: {
                                                    backgroundColor: color.hex
                                                }
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                                                className: "pp-pantone-label",
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("strong", {
                                                        children: color.name
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("span", {
                                                        children: [
                                                            color.id,
                                                            " \xb7 ",
                                                            color.hex.toUpperCase()
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    }, color.id))
                            }) : /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                className: "pp-table-wrap",
                                style: {
                                    maxHeight: 620
                                },
                                children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("table", {
                                    className: "pp-table",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("thead", {
                                            children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("tr", {
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("th", {
                                                        children: "色样"
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("th", {
                                                        children: "ID"
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("th", {
                                                        children: "名称"
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("th", {
                                                        children: "HEX"
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("th", {
                                                        children: "L"
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("th", {
                                                        children: "a"
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("th", {
                                                        children: "b"
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("th", {
                                                        children: "操作"
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("tbody", {
                                            children: visible.map((color)=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("tr", {
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                            children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                                                className: "pp-swatch",
                                                                style: {
                                                                    backgroundColor: color.hex
                                                                },
                                                                onClick: ()=>setFullColor(color)
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                            children: color.id
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                            children: color.name
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                            children: color.hex.toUpperCase()
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                            children: color.L
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                            children: color.a
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                            children: color.b
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("td", {
                                                            children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("button", {
                                                                type: "button",
                                                                className: "button button--sm button--ghost",
                                                                onClick: ()=>copy(color.hex, color.id),
                                                                children: copiedId === color.id ? '✓ 已复制' : '复制'
                                                            })
                                                        })
                                                    ]
                                                }, color.id))
                                        })
                                    ]
                                })
                            }),
                            filtered.length === 0 && /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                className: "pp-empty",
                                children: "没有找到匹配的颜色"
                            }),
                            filtered.length > visible.length && /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                style: {
                                    textAlign: 'center',
                                    marginTop: '1rem'
                                },
                                children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("button", {
                                    type: "button",
                                    className: "button button--outline button--primary button--sm",
                                    onClick: ()=>setLimit((n)=>n + 240),
                                    children: [
                                        "加载更多（剩余 ",
                                        filtered.length - visible.length,
                                        " 个）"
                                    ]
                                })
                            })
                        ]
                    })
                ]
            }),
            fullColor && /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                className: "pp-fullscreen-color",
                style: {
                    backgroundColor: fullColor.hex
                },
                onClick: ()=>setFullColor(null),
                children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                    className: "pp-fullscreen-card",
                    onClick: (e)=>e.stopPropagation(),
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                            className: "pp-fullscreen-swatch",
                            style: {
                                backgroundColor: fullColor.hex
                            }
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                            style: {
                                fontSize: '1.5rem',
                                fontWeight: 700
                            },
                            children: fullColor.name
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                            style: {
                                opacity: 0.85,
                                marginBottom: '0.75rem'
                            },
                            children: [
                                "Pantone ",
                                fullColor.id
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                            style: {
                                display: 'flex',
                                gap: '1.25rem',
                                justifyContent: 'center',
                                marginBottom: '1rem'
                            },
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("span", {
                                    children: [
                                        "HEX: ",
                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("strong", {
                                            children: fullColor.hex.toUpperCase()
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("span", {
                                    children: [
                                        "Lab: ",
                                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("strong", {
                                            children: [
                                                fullColor.L,
                                                ", ",
                                                fullColor.a,
                                                ", ",
                                                fullColor.b
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                            className: "pp-toolbar",
                            style: {
                                justifyContent: 'center'
                            },
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("button", {
                                    type: "button",
                                    className: "button button--primary button--sm",
                                    onClick: ()=>copy(fullColor.hex, fullColor.id),
                                    children: copiedId === fullColor.id ? '✓ 已复制' : '复制色值'
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("button", {
                                    type: "button",
                                    className: "button button--sm",
                                    onClick: ()=>setFullColor(null),
                                    children: "关闭"
                                })
                            ]
                        })
                    ]
                })
            })
        ]
    });
}
function PantonePage() {
    return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(PantoneViewer, {});
}


},

};
;