import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className="container">
        <span className={styles.badge}>Docusaurus · GitHub Pages</span>
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/tools">
            打开印刷工具箱
          </Link>
          <Link
            className={clsx('button button--outline button--lg', styles.outlineButton)}
            to="/docs/intro">
            阅读文档
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="divib-cc 的文档、笔记与开源项目展示站点">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <section className={styles.toolsSection}>
          <div className="container">
            <div className={styles.toolsHeading}>
              <Heading as="h2">印刷工具箱</Heading>
              <p>从 PDF 拼版、版筒匹配到 Pantone 色卡，全部在浏览器本地完成</p>
            </div>
            <div className="row">
              {[
                {to: '/tools/pdf-compose', icon: '📐', title: 'PDF 拼版编辑器', desc: '多文件横向拼版与纵向重复，自动标注尺寸、出血与专色'},
                {to: '/tools/banding-label', icon: '🩹', title: '创口贴标注', desc: '自动匹配 60–140 齿版筒并生成黑标与齿数信息'},
                {to: '/tools/cylinder-calc', icon: '⚙️', title: '齿数计算器', desc: '按间距区间与产品高度筛选可用版筒'},
                {to: '/tools/seamless-pattern', icon: '🧮', title: '无缝花纹计算', desc: '寻找最接近的整数倍数与缩放百分比'},
                {to: '/tools/pantone', icon: '🎨', title: '潘通色卡', desc: '本地解析 Pantone Solid Coated 2024 V5 色库'},
              ].map((item) => (
                <div key={item.to} className="col col--4" style={{marginBottom: '1rem'}}>
                  <Link to={item.to} className={styles.toolCard}>
                    <span className={styles.toolIcon}>{item.icon}</span>
                    <Heading as="h3">{item.title}</Heading>
                    <p>{item.desc}</p>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
