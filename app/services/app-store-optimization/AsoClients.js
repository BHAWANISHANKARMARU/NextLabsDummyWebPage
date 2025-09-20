"use client";
import React from 'react';
import styles from './AsoClients.module.css';
import { useTheme } from '../../context/ThemeContext';
import ClientBox from '../../Components/ClientBox'; // Import ClientBox

const AsoClients = () => {
  const { theme } = useTheme();
  return (
    <section className={`${styles.clientsSection} ${theme === 'dark' ? styles.dark : ''}`}>
      <div className="container">
        <ClientBox />
      </div>
    </section>
  );
};

export default AsoClients;
