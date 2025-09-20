'use client';
import React, { useEffect, useRef, useState } from 'react';
import styles from './WhyJoinUs.module.css';
import { useTheme } from '../context/ThemeContext';

const reasons = [
  {
    icon: (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" /></svg>),
    title: 'Innovative Projects',
    description: 'Work on cutting-edge ASO and SEO projects that challenge and inspire.',
  },
  {
    icon: (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.75 13.5l10.5-11.25L17.25 4.5m-10.5 11.25L21 3m0 0h-5.25M21 3v5.25m-10.5 11.25L3 13.5m0 0h5.25M3 13.5v5.25m10.5-11.25L21 3m0 0h-5.25M21 3v5.25m-10.5 11.25L3 13.5m0 0h5.25M3 13.5v5.25" /></svg>),
    title: 'Continuous Learning',
    description: 'Access to workshops, courses, and mentorship to foster your growth.',
  },
  {
    icon: (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 18.75V10.5m0 0a2.25 2.25 0 00-2.25-2.25H13.5m0 0a2.25 2.25 0 00-2.25-2.25H6.75m0 0A2.25 2.25 0 004.5 6.75v.75A2.25 2.25 0 006.75 9h.75m0 0a2.25 2.25 0 012.25 2.25v2.25m0 0a2.25 2.25 0 002.25 2.25h2.25m0 0a2.25 2.25 0 012.25 2.25V18m0 0a2.25 2.25 0 002.25 2.25H21m-18 0h.008v.008H3v-.008zm0 0h.008v.008H3v-.008zm0 0h.008v.008H3v-.008z" /></svg>),
    title: 'Collaborative Culture',
    description: 'Join a team of passionate experts who support and uplift each other.',
  },
  {
    icon: (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557L3.27 9.34a.562.562 0 01.32-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>),
    title: 'Impactful Work',
    description: 'Your contributions directly influence the success of leading apps worldwide.',
  },
];

const ReasonCard = ({ reason, index }) => {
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
    <div ref={domRef} className={`${styles.reasonCard} ${animationClass}`}>
      <div className={styles.iconWrapper}>{reason.icon}</div>
      <h3 className={styles.title}>{reason.title}</h3>
      <p className={styles.description}>{reason.description}</p>
    </div>
  );
};

const WhyJoinUs = () => {
  const { theme } = useTheme();
  return (
    <section className={`${styles.whyJoinUsContainer} ${theme === 'dark' ? styles.dark : ''}`}>
      <div className="container">
        <h2 className={styles.heading}>Why Join NextLabs?</h2>
        <div className={styles.reasonsGrid}>
          {reasons.map((reason, index) => (
            <ReasonCard key={index} reason={reason} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyJoinUs;
