"use client";
import React, { useEffect, useRef, useState } from 'react';
import styles from './CompanyHistory.module.css';
import { useTheme } from '../context/ThemeContext';

const historyEvents = [
  {
    year: 2016,
    event: 'The Foundation of NextLabs.io',
    description: 'We started in 2016, with a firm belief that Mobile is the future. We mastered acquisition, and then got into engagement, retention, and ASO.',
  },
  {
    year: 2018,
    event: 'The Genesis',
    description: 'NextLabs.io was founded with a clear mission: to demystify app store optimization and deliver data-driven results.',
  },
  {
    year: 2019,
    event: 'Launch of Our ASO Platform',
    description: 'We unveiled our first proprietary tool, empowering clients with unparalleled keyword research and performance tracking capabilities.',
  },
  {
    year: 2021,
    event: 'Global Expansion',
    description: 'To better serve our growing international client base, we opened new offices in the vibrant tech hubs of London and Singapore.',
  },
  {
    year: 2023,
    event: 'Industry Recognition',
    description: 'Our commitment to innovation and client success was recognized as we were awarded \"Top ASO Agency of the Year.\"',
  },
];

const TimelineItem = ({ item, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        setIsVisible(entry.isIntersecting);
      });
    }, { threshold: 0.5 }); // Trigger when 50% of the item is visible

    observer.observe(domRef.current);
    return () => {
      if (domRef.current) {
        observer.unobserve(domRef.current);
      }
    };
  }, []);

  const isLeft = index % 2 === 0;
  const itemClass = isLeft ? styles.left : styles.right;
  const animationClass = isVisible
    ? (isLeft ? styles.animateLeft : styles.animateRight)
    : (isLeft ? styles.initialHiddenLeft : styles.initialHiddenRight); // Apply initial hidden state

  return (
    <div
      ref={domRef}
      className={`${styles.timelineItem} ${itemClass} ${animationClass}`}
    >
      <div className={styles.timelineContent}>
        <h3 className={styles.year}>{item.year}</h3>
        <h4 className={styles.event}>{item.event}</h4>
        <p className={styles.description}>{item.description}</p>
      </div>
    </div>
  );
};

const CompanyHistory = () => {
  const { theme } = useTheme();
  return (
    <section className={`${styles.historySection} ${theme === 'dark' ? styles.dark : ''}`}>
      <div className="container">
        <h2 className={styles.heading}>Our Journey Through Time</h2>
        <p className={styles.subheading}>A timeline of our milestones, innovation, and growth.</p>

        <div className={styles.timeline}>
          {historyEvents.map((item, index) => (
            <TimelineItem key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyHistory;
