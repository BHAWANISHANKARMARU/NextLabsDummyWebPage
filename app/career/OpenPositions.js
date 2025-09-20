'use client';
import React, { useEffect, useRef, useState } from 'react';
import styles from './OpenPositions.module.css';
import { useTheme } from '../context/ThemeContext';

const positions = [
  {
    id: 1,
    title: 'Senior ASO Specialist',
    location: 'Remote',
    type: 'Full-time',
    description: 'Lead ASO strategies for key clients, driving organic growth and visibility.',
    icon: (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.564 23.564 0 0112 15.75c-2.648 0-5.195-.429-7.5-1.445M12 10.5a3 3 0 11-6 0 3 3 0 016 0zm9 0a3 3 0 11-6 0 3 3 0 016 0zm-9 0a3 3 0 11-6 0 3 3 0 016 0z" /></svg>),
  },
  {
    id: 2,
    title: 'Data Analyst (ASO/SEO)',
    location: 'New York, NY',
    type: 'Full-time',
    description: 'Analyze large datasets to uncover insights and optimize app performance.',
    icon: (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3 3 6-6m-4-3h4a2 2 0 012 2v4a2 2 0 01-2 2h-4a2 2 0 01-2-2V7a2 2 0 012-2z" /></svg>),
  },
  {
    id: 3,
    title: 'Junior Content Writer',
    location: 'Remote',
    type: 'Part-time',
    description: 'Create compelling and SEO-optimized content for app store listings and blogs.',
    icon: (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>),
  },
];

const PositionCard = ({ position, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        setIsVisible(entry.isIntersecting);
      });
    }, { threshold: 0.5 });

    observer.observe(domRef.current);
    return () => {
      if (domRef.current) {
        observer.unobserve(domRef.current);
      }
    };
  }, []);

  const animationClass = isVisible
    ? styles.animateIn
    : styles.initialHidden;

  return (
    <div ref={domRef} className={`${styles.positionCard} ${animationClass}`}>
      <div className={styles.iconWrapper}>{position.icon}</div>
      <h3 className={styles.title}>{position.title}</h3>
      <div className={styles.details}>
        <span className={styles.detailItem}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0L6.343 16.657a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> {position.location}</span>
        <span className={styles.detailItem}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> {position.type}</span>
      </div>
      <p className={styles.description}>{position.description}</p>
      <a href="#" className={styles.applyButton}>Apply Now <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.564 23.564 0 0112 15.75c-2.648 0-5.195-.429-7.5-1.445M12 10.5a3 3 0 11-6 0 3 3 0 016 0zm9 0a3 3 0 11-6 0 3 3 0 016 0zm-9 0a3 3 0 11-6 0 3 3 0 016 0z" /></svg></a>
    </div>
  );
};

const OpenPositions = () => {
  const { theme } = useTheme();
  return (
    <section className={`${styles.openPositionsContainer} ${theme === 'dark' ? styles.dark : ''}`}>
      <div className="container">
        <h2 className={styles.heading}>Current Open Positions</h2>
        <div className={styles.positionsGrid}>
          {positions.map((position, index) => (
            <PositionCard key={position.id} position={position} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OpenPositions;
