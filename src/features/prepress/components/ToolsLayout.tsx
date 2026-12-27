import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import React from 'react';

interface ToolTab {
  to: string;
  label: string;
}

export const TOOL_TABS: ToolTab[] = [
  {to: '/tools', label: '总览'},
  {to: '/tools/pdf-compose', label: 'PDF 拼版'},
  {to: '/tools/banding-label', label: '创口贴标注'},
  {to: '/tools/cylinder-calc', label: '齿数计算'},
  {to: '/tools/seamless-pattern', label: '无缝花纹'},
  {to: '/tools/pantone', label: '潘通色卡'},
];

interface Props {
  title: string;
  description: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}

export default function ToolsLayout({title, description, children, actions}: Props) {
  return (
    <Layout title={title} description={description} wrapperClassName="pp-layout-wrapper">
      <div className="pp-shell">
        <div className="pp-header">
          <div>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          {actions && <div className="pp-toolbar">{actions}</div>}
        </div>
        <nav className="pp-toolbar" aria-label="印刷工具导航">
          {TOOL_TABS.map((tab) => (
            <Link
              key={tab.to}
              to={tab.to}
              className="button button--sm button--outline button--primary"
            >
              {tab.label}
            </Link>
          ))}
        </nav>
        {children}
      </div>
    </Layout>
  );
}
