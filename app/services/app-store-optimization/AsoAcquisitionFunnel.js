"use client";
import React, { useState } from 'react';
import styles from './AsoAcquisitionFunnel.module.css';
import { useTheme } from '../../context/ThemeContext';

const funnelPoints = [
  'We work on all 7 areas of acquisition (You can click the chart to dive in).',
  'There are well over 20 sub-properties that influences acquisition - eg: logo, brand name, ratings, etc.',
  'There are at least 50 other properties that are generally not covered, we work majority of them, behind the doors.',
  'Our proprietary technology enables you to rank on any keyword, or get into similar app section.',
  'Our app store optimization service stands out in a crowded market by delivering guaranteed results.',
  'Our ASO services are rated at', // This point is incomplete, I'll keep it as is for now.
];

const pieChartData = [
  {
    name: 'Impressions',
    value: 40,
    color: '#3b82f6',
    details: {
      overview: 'Impressions represent the total number of times your app listing was viewed.',
      metrics: [
        { label: 'Total Impressions', value: '10,000,000' },
        { label: 'Organic Impressions', value: '8,000,000' },
        { label: 'Paid Impressions', value: '2,000,000' },
        { label: 'Daily Average', value: '330,000' },
      ],
      breakdown: [
        { category: 'Search', value: '60%' },
        { category: 'Browse', value: '30%' },
        { category: 'Referral', value: '10%' },
      ],
    },
  },
  {
    name: 'Clicks',
    value: 30,
    color: '#007bff',
    details: {
      overview: 'Clicks indicate how many users tapped on your app listing after seeing it.',
      metrics: [
        { label: 'Total Clicks', value: '1,000,000' },
        { label: 'Organic Clicks', value: '700,000' },
        { label: 'Paid Clicks', value: '300,000' },
        { label: 'Click-Through Rate', value: '10%' },
      ],
      breakdown: [
        { category: 'Search', value: '70%' },
        { category: 'Browse', value: '20%' },
        { category: 'Referral', value: '10%' },
      ],
    },
  },
  {
    name: 'Conversions',
    value: 20,
    color: '#60a5fa',
    details: {
      overview: 'Conversions measure the number of users who installed your app after clicking on the listing.',
      metrics: [
        { label: 'Total Conversions', value: '200,000' },
        { label: 'Conversion Rate', value: '20%' },
        { label: 'New Users', value: '150,000' },
        { label: 'Re-downloads', value: '50,000' },
      ],
      breakdown: [
        { category: 'Organic', value: '80%' },
        { category: 'Paid', value: '20%' },
      ],
    },
  },
  {
    name: 'Retention',
    value: 10,
    color: '#93c5fd',
    details: {
      overview: 'Retention tracks how many users continue to use your app over time.',
      metrics: [
        { label: 'Day 1 Retention', value: '45%' },
        { label: 'Day 7 Retention', value: '25%' },
        { label: 'Day 30 Retention', value: '10%' },
        { label: 'Monthly Active Users', value: '500,000' },
      ],
      breakdown: [
        { category: 'Active Users', value: '70%' },
        { category: 'Churned Users', value: '30%' },
      ],
    },
  },
];

const PieChart = ({ data }) => {
  const [hoveredSlice, setHoveredSlice] = useState(null);
  const [selectedSliceDetails, setSelectedSliceDetails] = useState(null); // State for clicked slice details

  let total = data.reduce((sum, d) => sum + d.value, 0);
  let startAngle = 0;

  const getPath = (value, color, index) => {
    const endAngle = startAngle + (value / total) * 360;
    const largeArcFlag = value / total > 0.5 ? 1 : 0;

    const x1 = 50 + 50 * Math.cos(startAngle * Math.PI / 180);
    const y1 = 50 + 50 * Math.sin(startAngle * Math.PI / 180);
    const x2 = 50 + 50 * Math.cos(endAngle * Math.PI / 180);
    const y2 = 50 + 50 * Math.sin(endAngle * Math.PI / 180);

    const pathData = [
      `M 50 50`,
      `L ${x1} ${y1}`,
      `A 50 50 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      `Z`
    ].join(' ');

    startAngle = endAngle; // Update startAngle for the next slice

    return (
      <path
        key={index}
        d={pathData}
        fill={color}
        onMouseEnter={() => setHoveredSlice(data[index])}
        onMouseLeave={() => setHoveredSlice(null)}
        onClick={() => setSelectedSliceDetails(data[index])} // Set details on click
        className={styles.pieSlice}
      />
    );
  };

  return (
    <div className={styles.chartContainer}>
      <svg className={styles.pieChart} viewBox="0 0 100 100">
        {data.map((d, i) => getPath(d.value, d.color, i))}
      </svg>
      {hoveredSlice && (
        <div className={styles.tooltip}>
          {hoveredSlice.name}: {hoveredSlice.value}%
        </div>
      )}
      {selectedSliceDetails && (
        <div className={styles.detailedView}>
          <h4 className={styles.detailedViewTitle}>Details for {selectedSliceDetails.name}</h4>
          <p className={styles.detailedViewOverview}>{selectedSliceDetails.details.overview}</p>

          <div className={styles.detailedMetricsGrid}>
            {selectedSliceDetails.details.metrics.map((metric, idx) => (
              <div key={idx} className={styles.metricItem}>
                <span className={styles.metricLabel}>{metric.label}:</span>
                <span className={styles.metricValue}>{metric.value}</span>
              </div>
            ))}
          </div>

          {selectedSliceDetails.details.breakdown && (
            <>
              <h5 className={styles.breakdownTitle}>Breakdown:</h5>
              <ul className={styles.breakdownList}>
                {selectedSliceDetails.details.breakdown.map((item, idx) => (
                  <li key={idx}>{item.category}: {item.value}</li>
                ))}
              </ul>
            </>
          )}

          <button onClick={() => setSelectedSliceDetails(null)} className={styles.closeDetailedViewButton}>Close Details</button>
        </div>
      )}
    </div>
  );
};

const AsoAcquisitionFunnel = () => {
  const { theme } = useTheme();
  return (
    <section className={`${styles.funnelSection} ${theme === 'dark' ? styles.dark : ''}`}>
      <div className="container">
        <h2 className={styles.heading}>A 360 Degree Focus on Your Acquisition Funnel</h2>
        <div className={styles.contentGrid}>
          <div className={styles.textColumn}>
            <ul className={styles.funnelList}>
              {funnelPoints.map((point, index) => (
                <li key={index} className={styles.funnelListItem}>{point}</li>
              ))}
            </ul>
          </div>
          <div className={styles.imageColumn}>
            <PieChart data={pieChartData} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AsoAcquisitionFunnel;