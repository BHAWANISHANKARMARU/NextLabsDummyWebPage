'use client';

import { useEffect, useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import styles from './CareerHero.module.css';
import { useTheme } from '../context/ThemeContext';
import careerHeroImage from '../assets/tools-hero-dark-image.png'; // Using a relevant image

export default function CareerHero() {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className={`${styles.heroSection} ${theme === 'dark' ? styles.dark : ''}`}>
      <Container className={styles.heroContainer}>
        <Row className="align-items-center gy-5">
          <Col
            lg={6}
            className={`mx-auto position-relative ${styles.fadeIn} ${isVisible ? styles.visible : ""}`}>
            <h1 className={styles.heroTitle}>
              <span className={`text-gradient`}>Join the #1 ASO</span>
              <br />
              <span>agency in the world</span>
            </h1>
            <h2 className={styles.heroSubtitle}>
              Ready To Make an Impact?
            </h2>
            <p className={styles.heroDescription}>
              Want to crunch terabytes of data to get insights? Build scalable systems that form the core of search and discovery systems? If the answer is yes – then NextLabs is the place for you.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-3">
              <Button className={styles.ctaButton}>
                See Open Positions <ArrowRight className={styles.btnIcon} size={18} />
              </Button>
            </div>
          </Col>
          <Col
            lg={6}
            className="d-flex justify-content-lg-end justify-content-center"
          >
            <div
              className={`${styles.heroVisual} ${styles.scaleIn} ${isVisible ? styles.visible : ""}`}>
              <Image
                src={careerHeroImage}
                alt="Career Hero Image"
                width={520}
                height={520}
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
