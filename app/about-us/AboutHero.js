import React from 'react';
import styles from './AboutHero.module.css';
import Image from 'next/image';
import aboutHeroImage from '../assets/aboutSection1.png'; // Using a relevant image

const AboutHero = () => {
  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            We are <span className={styles.textGradient}>NextLabs</span>
          </h1>
          <p className={styles.heroSubtitle}>
            A passionate team of innovators, strategists, and data-wizards dedicated to redefining digital growth and helping businesses succeed in the ever-evolving app landscape.
          </p>
          <div className={styles.ctaButtons}>
            <a href="#our-history" className={styles.ctaButton}>Our Story</a>
            <a href="#our-team" className={styles.secondaryButton}>Meet the Team</a>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <Image 
            src={aboutHeroImage} 
            alt="Our Team at NextLabs" 
            className={styles.heroVisualImg} 
            priority 
          />
        </div>
      </div>
    </section>
  );
};

export default AboutHero;