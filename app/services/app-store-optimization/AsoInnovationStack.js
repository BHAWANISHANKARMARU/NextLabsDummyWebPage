"use client";
import React, { useState, useRef, useEffect } from 'react';
import styles from './AsoInnovationStack.module.css';
import { useTheme } from '../../context/ThemeContext';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import listingIntelligenceImg from '@/app/assets/listingIntelligence.svg'; 
import abTestsImg from '@/app/assets/ab_testings.svg';
import ratingsMHRImg from '@/app/assets/rating&mhr.svg';
import anomaliesImg from '@/app/assets/anomalies.svg';
import engagementOpenCountImg from '@/app/assets/engagement.svg';

const innovationPoints = [
  {
    id: '01',
    title: 'Listing Intelligence',
    description: 'Identify the keywords that your competitors are using. Keep a close eye on the changes they make.',
    image: listingIntelligenceImg
  },
  {
    id: '02',
    title: 'A/B tests',
    description: 'Run effective A/B tests to optimize your app listing elements for maximum conversion.',
    image: abTestsImg
  },
  {
    id: '03',
    title: 'Ratings & MHR',
    description: 'Monitor and improve your app\'s ratings and Most Helpful Reviews (MHR) to boost credibility.',
    image: ratingsMHRImg
  },
  {
    id: '04',
    title: 'Anomalies',
    description: 'Detect and respond to unusual patterns or sudden changes in your app\'s performance metrics.',
    image: anomaliesImg
  },
  {
    id: '05',
    title: 'Engagement and Open Count',
    description: 'Track user engagement and app open rates to understand user behavior and optimize retention.',
    image: engagementOpenCountImg
  },
];

const AsoInnovationStack = () => {
  const { theme } = useTheme();
  const [selectedPoint, setSelectedPoint] = useState(innovationPoints[0]);
  const [trackerStyle, setTrackerStyle] = useState({});
  const listContainerRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const selectedIndex = innovationPoints.findIndex(s => s.id === selectedPoint.id);
    const selectedItem = itemRefs.current[selectedIndex];
    if (selectedItem && listContainerRef.current) {
      const containerRect = listContainerRef.current.getBoundingClientRect();
      const itemRect = selectedItem.getBoundingClientRect();
      const left = itemRect.left - containerRect.left + itemRect.width / 2 - 5; // 5 is half the tracker width
      const top = itemRect.bottom - containerRect.top - 5; // 5 is half the tracker height
      setTrackerStyle({ transform: `translate(${left}px, ${top}px)` });
    }
  }, [selectedPoint]);

  const handlePointClick = (point) => {
    setSelectedPoint(point);
  };

  return (
    <section className={`${styles.innovationSection} ${theme === 'dark' ? styles.dark : ''}`}>
      <div className="container">
        <h2 className={styles.heading}>Acquisition & App Intelligence</h2>
        <div className={styles.contentGrid}>
          {/* Left Side - Innovation Point List */}
          <div className={styles.pointsListColumn}>
            <div ref={listContainerRef} className={`${styles.pointsListContainer} position-relative`}>
              <div className={styles.clickTracker} style={trackerStyle} />
              {innovationPoints.map((point, index) => {
                const isSelected = selectedPoint.id === point.id;
                return (
                  <motion.div
                    key={point.id}
                    ref={el => itemRefs.current[index] = el}
                    className={`${styles.pointItem} p-4 position-relative rounded-3 border-bottom`}
                    onClick={() => handlePointClick(point)}
                    whileHover={{ x: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {isSelected && (
                      <motion.div
                        className={styles.activePointPill}
                        layoutId="activePointPill"
                        transition={{ duration: 0.5, type: "spring" }}
                      />
                    )}
                    <div className="d-flex align-items-center position-relative">
                      <div className={`p-3 rounded me-3 ${isSelected ? 'bg-primary-subtle text-primary' : (theme === 'light' ? 'bg-white shadow' : 'bg-body-secondary')}`}>
                        <span className={styles.pointIdNumber}>{point.id}</span>
                      </div>
                      <h5 className={`fw-semibold mb-0 ${isSelected ? 'text-primary' : (theme === 'dark' ? 'text-muted' : 'text-dark')}`}>
                        {point.title}
                      </h5>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Side - Content Panel (Image) */}
          <div className={styles.contentPanelColumn}>
            <motion.div
              className={`${styles.contentPanel} h-100 p-5 rounded-4 ${theme === 'light' ? 'bg-primary-subtle shadow' : 'bg-dark border border-secondary'} d-flex flex-column justify-content-center`}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedPoint.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="d-flex flex-column gap-5"
                >
                  {selectedPoint.image ? (
                    <Image
                      src={selectedPoint.image}
                      alt={selectedPoint.title}
                      width={500}
                      height={500}
                      className={styles.contentImage}

                    />
                  ) : (
                    <div className={styles.imagePlaceholder}>Image Placeholder</div>
                  )}
                  <h3 className={`fw-bold mb-0 ${theme === 'dark' ? 'text-light' : 'text-dark'}`}>{selectedPoint.title}</h3>
                  <p className={theme === 'light' ? 'text-dark' : 'text-light'} >{selectedPoint.description}</p>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AsoInnovationStack;