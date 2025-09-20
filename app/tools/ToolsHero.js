'use client';

import { useEffect, useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import styles from './ToolsHero.module.css';
import { useTheme } from "../context/ThemeContext";
import toolsImageDark from "@/app/assets/tools-hero-dark-image.png";
import toolsImageLight from "@/app/assets/tools-hero-white-image.jpg";

export default function ToolsHero() {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const [isTitleVisible, setIsTitleVisible] = useState(false);
  const [isSubtitleVisible, setIsSubtitleVisible] = useState(false);
  const rotatingWords = [
    "smarter decisions",
    "faster growth",
    "better insights",
    "higher ROI",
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
      <Container className={`${styles.heroContainer}text-center text-lg-start`}>
        <Row className="align-items-center gy-5">
          <Col
            lg={5}
            className="d-flex justify-content-center"
          >
            <div
              className={`${styles.heroVisual} ${styles.scaleIn} ${isVisible ? styles.visible : ""}`}>
              <Image
                src={theme === 'light' ? toolsImageLight : toolsImageDark}
                alt="Tools Hero Image"
                width={520}
                height={520}
                className={styles.heroVisualImg}
                priority
              />
            </div>
          </Col>
          <Col
            lg={7}
            className={`position-relative ${styles.fadeIn} ${isVisible ? styles.visible : ""}`}>
            <h1 className={styles.heroTitle}>
              <span className={`text-gradient  ${isTitleVisible ? styles.burstIn : ''}`}>  Unlock Your App&apos;s</span>
              <br />
              <span className={`${isSubtitleVisible ? styles.wipeIn : ''}`}>Potential</span>
            </h1>
            <h2 className={styles.heroRotatingLine}>
              For{" "}
              <span
                key={wordIndex}
                className={`${animations[animationIndex]} ${styles['rotating-text-gradient']}`}
                aria-live="polite"
              >
                {rotatingWords[wordIndex]}
              </span>
            </h2>
            <p className={styles.heroSubtitle}>
              Powerful tools to optimize, analyze, and grow your mobile applications.
            </p>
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