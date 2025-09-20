"use client";
import React, { useState } from 'react';
import styles from './AsoEngagementRetention.module.css';
import { useTheme } from '../../context/ThemeContext';
import { Carousel } from 'react-bootstrap';
import Image from 'next/image';
import CoursoleImage from '@/app/assets/User&Device Info.svg'

const carouselData = [
  {
    id: 1,
    title: 'Engagement & Retention',
    subtitle: 'A tailored engagement and retention solution.',
    points: [
      'Deep Insights on the traffic and engagement .',
      'Go beyond your standard analytics.',
      'Engage the right set of users at the right time.',
      'Integrate that into your overall ASO SWOT analysis .',
    ],
    chartType: 'pie', // Indicate chart type for this slide
    chartData: [
      { name: 'Active Users', value: 60, color: '#10b981' },
      { name: 'Churned Users', value: 25, color: '#ef4444' },
      { name: 'New Users', value: 15, color: '#f59e0b' },
    ],
    image: null, // No image for this slide
  },
  {
    id: 2,
    title: 'Get a complete view of each and every user',
    subtitle: 'Automatically build profiles for every user who visits your app, storing demographic data along with all their different interactions, campaign visits, and transaction history.',
    points: [], // No specific points for this slide
    chartType: null, // No chart for this slide
    image: CoursoleImage
  },
];

// Reusing PieChart component from AsoAcquisitionFunnel
// This would ideally be a shared component in a real project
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

const AsoEngagementRetention = () => {
  const { theme } = useTheme();
  return (
    <section className={`${styles.engagementSection} ${theme === 'dark' ? styles.dark : ''}`}>
      <div className="container">
        <h2 className={styles.heading}>Engagement & Retention</h2>
        <p className={styles.subheading}>A tailored engagement and retention solution.</p>
        <Carousel controls={false} indicators={true} interval={null} className={styles.carouselContainer}>
          {carouselData.map(slide => (
            <Carousel.Item key={slide.id} className={styles.carouselItem}>
              <div className={styles.contentGrid}>
                {slide.chartType === 'pie' && (
                  <div className={styles.chartColumn}>
                    <PieChart data={slide.chartData} />
                  </div>
                )}
                {slide.image === null && slide.chartType === null && (
                  <div className={styles.imageColumn}>
                    <div className={styles.imagePlaceholder}>Image Placeholder</div>
                  </div>
                )}
                {slide.image && (
                  <div className={styles.imageColumn}>
                    <Image src={slide.image} alt={slide.title} width={500} height={300} className={styles.carouselImage} />
                  </div>
                )}
                <div className={styles.textColumn}>
                  <h3 className={styles.slideTitle}>{slide.title}</h3>
                  <p className={styles.slideSubtitle}>{slide.subtitle}</p>
                  {slide.points.length > 0 && (
                    <ul className={styles.engagementList}>
                      {slide.points.map((point, index) => (
                        <li key={index} className={styles.engagementListItem}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
    </section>
  );
};

export default AsoEngagementRetention;