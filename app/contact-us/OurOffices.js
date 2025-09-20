"use client";
import React from 'react';
import styles from './OurOffices.module.css';
import { useTheme } from '../context/ThemeContext';

const OfficeCard = ({ city, address, isHeadOffice }) => {
  const { theme } = useTheme();
  return (
    <div className={`${styles.officeCard} ${isHeadOffice ? styles.headOffice : ''} ${theme === 'dark' ? styles.dark : ''}`}>
      {isHeadOffice && <span className={styles.headOfficeLabel}>Head Office</span>}
      <div className={styles.cardContent}>
        <h3>{city}</h3>
        <p>{address}</p>
      </div>
    </div>
  );
};

const OurOffices = () => {
  const { theme } = useTheme();
  const offices = [
    {
      city: 'Mumbai',
      address: '123 Commerce House, Ballard Estate, Mumbai, Maharashtra 400001',
    },
    {
      city: 'Bengaluru',
      address: '456 Tech Park, Electronic City, Bengaluru, Karnataka 560100',
      isHeadOffice: true,
    },
    {
      city: 'Sydney',
      address: '789 Innovation Drive, Macquarie Park, Sydney, NSW 2113',
    },
  ];

  return (
    <div className={` ${styles.officesSection} ${theme === 'dark' ? styles.dark : ''}`}>
      <div className="container">
        <h2 className="text-center mb-5">Our Offices</h2>
        <div className={styles.officesGrid}>
          {offices.map((office) => (
            <OfficeCard key={office.city} {...office} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurOffices;
