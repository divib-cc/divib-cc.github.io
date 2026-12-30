---
id: prepress-tools
title: 印刷工具箱
sidebar_position: 4
---

# 印刷工具箱

本站内置的印刷 prepress 工具集由本地 React + pdf-lib 应用重构迁移而来，全部在浏览器端处理，文件不上传服务器。入口为 [`/tools`](/tools)。

## 功能一览

| 工具 | 路径 | 说明 |
| --- | --- | --- |
| PDF 拼版编辑器 | `/tools/pdf-compose` | 多 PDF 横向拼版、纵向重复、拖拽排序、单页/整版预览与下载 |
| 标签内容提取 | `/tools/label-extract` | 批量拖入 PDF，本地提取每页标签、识别「做 N 张」并按序号与数量命名（`<原名>_<序号>_<数量>张.pdf`），数量可手动校正，尺寸可配置、可翻页预览、下载单份或打包 ZIP |
| 创口贴标注 | `/tools/banding-label` | 按画板高度匹配 60–140 齿版筒，输出带出血、黑标、尺寸、齿数的 PDF |
| 齿数计算器 | `/tools/cylinder-calc` | 按间距区间、高度与根数筛选候选版筒 |
| 无缝花纹计算 | `/tools/seamless-pattern` | 在 320 以内寻找最接近的整数倍数组合与缩放百分比 |
| 潘通色卡 | `/tools/pantone` | 解析 Adobe ACB 色库，支持搜索、卡片/列表视图、全屏与复制色值 |

## 重构后的代码分层

```
src/features/prepress/
├── domain/         纯领域模型与计算（无 UI 依赖）
│   ├── types.ts          TrimBox / BleedMm / SpotColor / CylinderInfo / ComposeItem …
│   ├── constants.ts      齿距 3.175mm、现有版筒库存、默认参数
│   ├── cylinder.ts       版筒候选计算与最优匹配
│   ├── multiplier.ts     最接近倍数计算
│   └── labelExtract.ts   标签纸张尺寸与等比缩放布局
├── pdf/            PDF 引擎（按需动态加载 pdf-lib / fontkit / pdf.js / jszip）
│   ├── units.ts          毫米↔点换算、颜色转换、文本截断
│   ├── document.ts       字体缓存、裁切框读取、Blob 下载
│   ├── annotations.ts    统一的标注绘制原语（消除原项目重复实现）
│   ├── directionArrowPath.ts  提取出的出纸箭头 SVG 路径
│   ├── compose.ts        横向拼版与单页扩展
│   ├── banding.ts        单页版筒标注
│   └── labelExtract.ts   基于 pdf.js 的标签区域检测与 148.5×105mm 矢量裁剪
├── pantone/        ACB 解析与单例缓存
├── hooks/          Blob URL 生命周期管理、色库懒加载
└── components/     通用 UI（上传、方向选择、专色选择、预览、布局）
```

## 相比原项目的主要优化

1. **消除重复模块**：原 `pdfTool.ts` 与 `pdfUtils.ts` 重复定义 `drawLinesT` / `drawLinesL` 及居中计算，现统一为 `annotations.ts` 中的一套绘制原语。
2. **单向依赖与纯领域层**：领域模型不再混入 Ant Design 的 `UploadFile` / `RcFile` 类型，PDF 引擎不再反向依赖状态 store。
3. **修复副作用与内存泄漏**：以 React 局部状态 + 防抖自动预览替代 HOX 全局 store 的连锁 `useEffect`；Blob URL 在替换与卸载时自动 `revokeObjectURL`。
4. **修复几何与索引问题**：统一使用裁切框（TrimBox）作为拼版与标注基准，修正多文件拼版时 `pageInfos` 与 `pdfInfos` 的索引错位，单页标注改为单次坐标变换而非跨文档复制 + `translateContent`。
5. **按需加载**：`pdf-lib`、`@pdf-lib/fontkit` 仅在浏览器端动态导入；9.3 MB 中文字体与 Pantone 色库均按需拉取并缓存，避免阻塞站点首屏。
6. **补全功能**：创口贴标注页新增 PDF 下载按钮（原项目仅有预览）；拼版页支持交互调整横纵间距与左移/右移排序。
7. **Docusaurus 原生样式**：使用 Infima 设计变量实现浅色/深色主题，无额外 UI 框架依赖。
8. **标签内容提取**：用 `pdf.js` 解析文本、图片与矢量路径坐标，按锚点自动定位每页标签块，过滤订单说明，并从「做 N 张」识别该页印刷数量；再通过 `pdf-lib` 的 `embedPage` 裁剪框矢量嵌入，等比缩放居中放入默认 148.5×105mm（可配置、最小白边默认 5 mm）页面，逐页输出 `<原名>_<序号>_<数量>张.pdf` 并支持打包 ZIP。识别数量可在结果表中直接修改，文件名同步更新；纯本地处理，不上传、不加载字体，拖入即出结果，按需打开可翻页预览。
