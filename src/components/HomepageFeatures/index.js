import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const DocsIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" role="img" aria-hidden="true">
    <rect x="9" y="6" width="30" height="36" rx="4" stroke="currentColor" strokeWidth="2.5" />
    <path d="M16 16h16M16 24h16M16 32h10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const BlogIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" role="img" aria-hidden="true">
    <rect x="7" y="9" width="34" height="30" rx="4" stroke="currentColor" strokeWidth="2.5" />
    <path d="M7 18h34M14 13h2M20 13h2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M14 25h20M14 32h13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const CodeIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" role="img" aria-hidden="true">
    <path d="M17 14L8 24l9 10M31 14l9 10-9 10M27 10l-6 28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FeatureList = [
  {
    title: '结构清晰的文档',
    Icon: DocsIcon,
    description: '使用 Markdown / MDX 编写指南与笔记，自动生成侧边栏、目录和搜索索引。',
  },
  {
    title: '持续更新的博客',
    Icon: BlogIcon,
    description: '记录项目进展、发布说明与技术总结，自动生成 RSS / Atom 订阅源。',
  },
  {
    title: '开源与自动化',
    Icon: CodeIcon,
    description: '源码托管在 GitHub，推送到 main 分支即可由 Actions 自动构建并发布。',
  },
];

function Feature({Icon, title, description}) {
  return (
    <div className={clsx('col col--4', styles.featureCol)}>
      <div className={styles.card}>
        <div className={styles.iconWrap}>
          <Icon />
        </div>
        <Heading as="h3" className={styles.title}>
          {title}
        </Heading>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
