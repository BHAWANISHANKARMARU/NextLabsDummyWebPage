"use client";
import React from 'react';
import styles from './AsoBestAgency.module.css';
import { useTheme } from '../../context/ThemeContext';

const AsoBestAgency = () => {
  const { theme } = useTheme();
  return (
    <section className={`${styles.bestAgencySection} ${theme === 'dark' ? styles.dark : ''}`}>
      <div className="container text-center">
        <h2 className={styles.heading}>Best App Marketing Agency for a Reason</h2>
        <p className={styles.description}>
          Our app store optimization service stands out in a crowded market by delivering guaranteed results.
          Our ASO services are rated at <span className={styles.highlight}>[Insert Rating Here]</span>
        </p>
        {/* You might want to add a rating component or image here */}
      </div>
    </section>
  );
};

export default AsoBestAgency;
