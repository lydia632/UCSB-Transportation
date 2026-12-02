
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';
import Admonition from '@theme/Admonition';

const PAPER_URL = '/paper/ucsb-transportation';

const takeaways = [
  'Current bus services do not adequately meet the transportation needs of UCSB students.',
  'Better bus timing aligned with class schedules can improve transportation reliability and reduce waiting times.',
  'A dedicated campus shuttle system can supplement existing MTD services and improve transportation accessibility for UCSB students.',
];

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}>
      <main className={styles.page}>
        <Link to={PAPER_URL} className={styles.titleLink}>
          <h1 className={styles.title}>
            Improving Bus Schedule and Campus Shuttle for UCSB Students
          </h1>
        </Link>

        <div className="byline">
          <span><strong>Alyssa Bauer</strong><br/>UC Santa Barbara</span>
          <span><strong>Nyrie Tavidian</strong><br/>UC Santa Barbara</span>
          <span><strong>Gabe Ventura</strong><br/>UC Santa Barbara</span>
          <span><strong>Lydia Li</strong><br/>UC Santa Barbara</span>
          <span><strong>Jian Qin</strong><br/>UC Santa Barbara</span>
        </div><br />

        <Admonition type="note" title="Key Takeaways">
          <ul>
            {takeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Admonition>

        <Link to={PAPER_URL} className={styles.readMore}>
          Read the full working paper →
        </Link>
      </main>
    </Layout>
  );
}
