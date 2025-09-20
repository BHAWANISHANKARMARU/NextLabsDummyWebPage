import React from 'react';
import styles from './MissionVision.module.css';

const MissionVision = () => {
  return (
    <section className={styles.mvSection}>
      <div className={`container ${styles.mvContainer}`}>
        <div className={styles.mvItem}>
          <div className={styles.iconWrapper}>
            {/* Placeholder for a new icon */}
            <svg className={styles.icon} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
          </div>
          <h2 className={styles.title}>Our Mission</h2>
          <p className={styles.description}>
            To empower businesses with cutting-edge digital marketing strategies that drive sustainable growth and measurable results. We are committed to delivering innovative solutions and exceptional service to every client.
          </p>
        </div>
        <div className={styles.divider}></div>
        <div className={styles.mvItem}>
          <div className={styles.iconWrapper}>
            {/* Placeholder for a new icon */}
            <svg className={styles.icon} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          </div>
          <h2 className={styles.title}>Our Vision</h2>
          <p className={styles.description}>
            To be the leading digital growth partner, recognized for our expertise, data-driven approach, and unwavering dedication to helping our clients dominate their industries in the digital landscape.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
