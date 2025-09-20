"use client";
import React from 'react';
import styles from './TeamIntro.module.css';
import { useTheme } from '../context/ThemeContext';
import Link from 'next/link';

const TeamIntro = () => {
  const { theme } = useTheme();
  return (
    <section className={`${styles.teamIntroSection} ${theme === 'dark' ? styles.dark : ''}`}>
      <div className="container text-center">
        <h2 className={styles.heading}>Meet our team of ASO experts</h2>
        <p className={styles.description}>
          Data geeks and tech nerds that help translate data into actionable insights.
        </p>
        <Link href="/career" className={styles.ctaButton}>
          Join Our Team
        </Link>
      </div>
    </section>
  );
};

export default TeamIntro;
