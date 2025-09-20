"use client";
import React from 'react';
import styles from './AsoUserView.module.css';
import { useTheme } from '../../context/ThemeContext';

const AsoUserView = () => {
  const { theme } = useTheme();
  return (
    <section className={`${styles.userViewSection} ${theme === 'dark' ? styles.dark : ''}`}>
      <div className="container text-center">
        <h2 className={styles.heading}>Get a complete view of each and every user</h2>
        <p className={styles.description}>
          Automatically build profiles for every user who visits your app, storing demographic data along with all their different interactions, campaign visits, and transaction history.
        </p>
        {/* You might want to add an image or illustration here */}
      </div>
    </section>
  );
};

export default AsoUserView;
