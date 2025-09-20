'use client';

import { useEffect, useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { useTheme } from "../context/ThemeContext"; // Import the theme context
import heroImageDark from "@/app/assets/image1.png"; // Keep the original as dark mode image
import heroImageLight from "@/app/assets/image1.webp"; // Import the new light mode image
import styles from './Hero.module.css';

export default function Hero() {
  const { theme } = useTheme(); // Get the current theme
  console.log("Current theme:", theme); // Debugging line to check the theme value
  const [isVisible, setIsVisible] = useState(false);
  const [isTitleVisible, setIsTitleVisible] = useState(false);
  const [isSubtitleVisible, setIsSubtitleVisible] = useState(false);
  const rotatingWords = [
    "higher rankings",
    "more installs",
    "lower acquisition costs",
    "sustained growth",
  ];
  const animations = [styles.flipWord, styles.burstIn, styles.bounceIn, styles.wipeIn];
  const [wordIndex, setWordIndex] = useState(0);
  const [animationIndex, setAnimationIndex] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const titleTimeout = setTimeout(() => setIsTitleVisible(true), 500);
    const subtitleTimeout = setTimeout(() => setIsSubtitleVisible(true), 1000);
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
      setAnimationIndex((prev) => (prev + 1) % animations.length);
    }, 2200);
    return () => {
      clearTimeout(titleTimeout);
      clearTimeout(subtitleTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <section id="home" className="min-vh-100 d-flex align-items-center position-relative overflow-hidden">
      <Container className={styles.heroContainer}>
        <Row className="align-items-center gy-5">
          <Col
            lg={6}
            className={`mx-auto position-relative ${styles.fadeIn} ${isVisible ? styles.visible : ""}`}>
            <h1 className={styles.heroTitle}>
              <span className={`text-gradient ${isTitleVisible ? styles.burstIn : ''}`}>#1 App Store</span>
              <br />
              <span className={`${isSubtitleVisible ? styles.wipeIn : ''}`}>Optimization </span>
            </h1>
            <h2 className={styles.heroRotatingLine}>
              We drive{" "}
              <span
                key={wordIndex}
                className={`${animations[animationIndex]} ${styles['rotating-text-gradient']}`}
                aria-live="polite"
              >
                {rotatingWords[wordIndex]}
              </span>
            </h2>
            <p className={styles.heroSubtitle}>
              Get your app or game to the top of app store search results with
              our advanced app store optimization and keyword research tools.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-3">
              <Button className={styles.ctaButton}>
                Contact Us <ArrowRight className={styles.btnIcon} size={18} />
              </Button>
              <Button className={styles.secondaryButton}>
                <Phone size={18} className="me-2" />
                Schedule a Demo
              </Button>
            </div>
          </Col>
          <Col
            lg={6}
            className="d-flex justify-content-lg-end justify-content-center"
          >
            <div
              className={`${styles.heroVisual} ${styles.scaleIn} ${isVisible ? styles.visible : ""}`}
            >
              <Image
                src={theme === 'light' ? heroImageLight : heroImageDark} // Conditionally set the image source
                alt="App Store Optimization Illustration"
                className={styles.heroVisualImg}
                priority
              />
            </div>
          </Col>
        </Row>
      </Container>
      <div className={styles.heroBgElements}>
        <div className={`${styles.floatingElement} ${styles.element1}`}></div>
        <div className={`${styles.floatingElement} ${styles.element2}`}></div>
        <div className={`${styles.floatingElement} ${styles.element3}`}></div>
      </div>
    </section>
  );
}