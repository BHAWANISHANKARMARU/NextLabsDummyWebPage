"use client";
import React from 'react';
import styles from './MetricsSection.module.css';
import { useTheme } from '../context/ThemeContext';

const metricsData = [
  {
    id: 1,
    value: '100+',
    label: 'Clients Worldwide',
  },
  {
    id: 2,
    value: '575+',
    label: 'Projects Completed',
  },
  {
    id: 3,
    value: '50+',
    label: 'Team Members',
  },
  {
    id: 4,
    value: '90m+',
    label: 'Traffic Generated',
  },
];

const MetricsSection = () => {
  const { theme } = useTheme();
  return (
    <section className={`${styles.metricsSection} ${theme === 'dark' ? styles.dark : ''}`}>
      <div className="container">
        <div className={styles.metricsGrid}>
          {metricsData.map((metric) => (
            <div key={metric.id} className={styles.metricCard}>
              <h3 className={styles.metricValue}>{metric.value}</h3>
              <p className={styles.metricLabel}>{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
