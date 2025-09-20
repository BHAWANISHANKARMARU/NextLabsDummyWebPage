'use client';

import { useEffect, useState } from "react";
import { Container, Button } from "react-bootstrap";
import { ArrowRight } from "lucide-react";
import styles from './BlogsHero.module.css';
import { useTheme } from '../context/ThemeContext';

export default function BlogsHero() {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className={`${styles.heroSection} ${theme === 'dark' ? styles.dark : ''}`}>
      <Container className="text-center"> {/* Centered content */}
        <h1 className={styles.heroTitle}>
          <span className={styles.textGradient}>Our Blog</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Stay informed with the latest trends, tips, and news in ASO, SEO, and digital marketing.
        </p>
        <Button className={styles.ctaButton}>
          Read Our Stories <ArrowRight className={styles.btnIcon} size={18} />
        </Button>
      </Container>
    </section>
  );
}