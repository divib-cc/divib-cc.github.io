import Link from '@docusaurus/Link';
import React from 'react';
import ToolsLayout from '../../features/prepress/components/ToolsLayout';

const TOOLS = [
  {
    to: '/tools/pdf-compose',
    title: 'PDF 拼版编辑器',
    desc: '多文件横向拼版、纵向重复、拖拽排序，自动生成尺寸/出血标注、追标与专色标记。',
    icon: '📐',
  },
  {
    to: '/tools/label-extract',
    title: '标签内容提取',
    desc: '自动提取 PDF 每页标签内容，等比缩放适配 148.5×105mm，预览数量并打包下载逐张 PDF。',
    icon: '🏷️',
  },
  {
    to: '/tools/banding-label',
    title: '创口贴标注',
    desc: '按画板高度自动匹配 60–140 齿版筒，实时预览带出血、黑标、齿数信息的成品 PDF。',
    icon: '🩹',
  },
  {
    to: '/tools/cylinder-calc',
    title: '齿数计算器',
    desc: '按间距区间、产品高度与现有色站根数筛选全部可用版筒参数。',
    icon: '⚙️',
  },
  {
    to: '/tools/seamless-pattern',
    title: '无缝花纹计算',
    desc: '在 320 以内寻找两个尺寸最接近的整数倍数，计算缩放百分比与换算值。',
    icon: '🧮',
  },
  {
    to: '/tools/pantone',
    title: '潘通色卡',
    desc: '本地解析 Pantone Solid Coated 2024 V5 色库，搜索、预览、全屏查看与复制色值。',
    icon: '🎨',
  },
];

export default function ToolsIndexPage() {
  return (
    <ToolsLayout title="印刷工具箱" description="全部在浏览器本地处理，PDF 文件不上传服务器">
      <div className="pp-item-grid">
        {TOOLS.map((tool) => (
          <Link key={tool.to} to={tool.to} className="pp-panel" style={{textDecoration: 'none', color: 'inherit'}}>
            <div style={{fontSize: '1.8rem', marginBottom: '0.4rem'}}>{tool.icon}</div>
            <h3 style={{margin: '0 0 0.4rem', fontSize: '1.05rem'}}>{tool.title}</h3>
            <p style={{margin: 0, fontSize: '0.85rem', color: 'var(--ifm-color-emphasis-700)'}}>{tool.desc}</p>
          </Link>
        ))}
      </div>
      <div className="pp-note">
        所有 PDF 解析、拼版与标注均通过 <code>pdf-lib</code> / <code>pdf.js</code> 在浏览器端完成；
        中文字体通过 CDN 镜像按需加载，潘通色库本地解析。
      </div>
    </ToolsLayout>
  );
}
