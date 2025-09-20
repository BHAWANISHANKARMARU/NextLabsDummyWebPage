"use client";
import React, { useEffect, useState } from "react";
import styles from "./AsoHero.module.css";
import { useTheme } from "../../context/ThemeContext"; // Adjust path
import Image from "next/image";
import asoHeroImage from "../../assets/servicesSEctionimage.svg"; // Placeholder image

const AsoHero = () => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      className={`${styles.heroSection} ${theme === "dark" ? styles.dark : ""}`}
    >
      <div className="container">
        <div className={`row ${styles.content}`}>
          <div className={`col col-lg-10 ${styles.heroContent}`}>
            <h1
              className={`${styles.heroTitle} ${
                isVisible ? styles.fadeInUp : ""
              }`}
            >
              App Store Optimization
            </h1>
            <p
              className={`${styles.heroSubtitle} ${
                isVisible ? styles.fadeInUp : ""
              }`}
            >
              Improve your impressions, click throughs and conversions with our
              app store optimization service. Any platform, any country, any
              language.
            </p>
            <div
              className={`${styles.ctaButtons} ${
                isVisible ? styles.fadeInUp : ""
              }`}
            >
              <a href="#schedule-demo" className={styles.ctaButton}>
                Schedule a Demo
              </a>
              <a href="/contact-us" className={styles.secondaryButton}>
                Contact Us
              </a>
            </div>
          </div>
          <div className={`col-lg-2 ${styles.heroVisual}`}>
            <Image
              src={asoHeroImage}
              alt="App Store Optimization"
              width={400}
              height={400}
              className={`${styles.heroVisualImg} ${
                isVisible ? styles.scaleIn : ""
              }`}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AsoHero;
