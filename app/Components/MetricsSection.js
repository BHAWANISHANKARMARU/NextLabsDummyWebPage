'use client';
import styles from "@/app/Components/MetricsSection.module.css"

export default function MetricsSection() {
    const metrics = [
  {
    value: "3M+",
    title: "Apps in our index",
    description:
      "We have indexed over three million apps to power our analytics engine, enabling deeper insights into ASO trends, competitive landscapes, and market growth indicators.",
  },
  {
    value: "1M+",
    title: "Major apps crawled everyday",
    description:
      "Every single day, over one million major apps are crawled, keeping our database fresh, enabling fast keyword discovery, organic rankings and up-to-date competitive intelligence.",
  },
  {
    value: "20B+",
    title: "Rows of data analyzed/day",
    description:
      "We process more than twenty billion rows of data daily, applying ML models and human insights to deliver accurate ASO, retention, and visibility optimizations for apps.",
  },
  {
    value: "250K+",
    title: "App analytics data",
    description:
      "Over 250 thousand app analytics records power our dashboards, helping you track installs, retention, user behavior, and performance to measure and improve growth over time.",
  },
];

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Infrastructure built for scale, speed and security</h2>
      <p className={styles.sectionDescription}>How we have helped companies scale and achieve their business goals.</p>
      <div className={styles.metricsGrid}>
        {metrics.map((metric, i) => (
          <div key={i} className={styles.metricCard}>
            <h3 className={styles.metricValue}>{metric.value}</h3>
            <h4 className={styles.metricTitle}>{metric.title}</h4>
            <p className={styles.metricDesc}>{metric.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}