"use client";
import React from 'react';
import styles from './OurValues.module.css';
import { FaHandshake, FaLightbulb, FaUsers, FaHeart } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const values = [
  {
    icon: <FaHandshake />,
    title: 'Integrity',
    description: 'We operate with honesty and transparency in all our dealings.',
  },
  {
    icon: <FaLightbulb />,
    title: 'Innovation',
    description: 'We constantly seek new and better ways to solve challenges.',
  },
  {
    icon: <FaUsers />,
    title: 'Collaboration',
    description: 'We believe in the power of teamwork and collective intelligence.',
  },
  {
    icon: <FaHeart />,
    title: 'Excellence',
    description: 'We are committed to delivering the highest quality in everything we do.',
  },
];

const OurValues = () => {
  const { theme } = useTheme();
  return (
    <section className={`${styles.ourValuesContainer} ${theme === 'dark' ? styles.dark : ''}`}>
      <h2 className={styles.heading}>Our Values</h2>
      <div className={styles.valuesGrid}>
        {values.map((value, index) => (
          <div key={index} className={styles.valueCard}>
            <div className={styles.icon}>{value.icon}</div>
            <h3 className={styles.title}>{value.title}</h3>
            <p className={styles.description}>{value.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurValues;
