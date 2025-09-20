'use client';
import Link from 'next/link';
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube, FaStar } from 'react-icons/fa';
import GooglePartnerBadge from './GooglePartnerBadge';
import { useTheme } from '@/app/context/ThemeContext';
import { motion } from 'framer-motion';
import styles from "./Footer.module.css";
import nextBlackIcon from '@/public/nextLabsBlackLogo.webp'
import nextWhiteIcon from '@/public/nextLabsWhiteLogo.png'
import Image from 'next/image';
export default function Footer() {
  const { theme } = useTheme();
  return (
    <footer className={`${styles.footerContainer} py-5 mt-5`}>
      <div className="container">
        <div className="row gy-4">
          {/* Left Column: About, Social */}
          <div className="col-lg-4 col-md-6">
            {theme === 'dark' ? (
              <Image src={nextWhiteIcon} alt="NextLabs.io" width={100} height={30} className="mb-3" />
            ) : (
              <Image src={nextBlackIcon} alt="NextLabs.io" width={100} height={30} className="mb-3" />
            )}
            <p className={`${styles.aboutText} fs-6 lh-base`}>
              Data-driven solutions to skyrocket your app&apos;s success.
            </p>
            <div className="d-flex gap-4 mt-4 mb-4 fs-4">
              <motion.a href="#" whileHover={{ scale: 1.2 }} className={styles.socialLink}><FaTwitter /></motion.a>
              <motion.a href="#" whileHover={{ scale: 1.2 }} className={styles.socialLink}><FaLinkedin /></motion.a>
              <motion.a href="#" whileHover={{ scale: 1.2 }} className={styles.socialLink}><FaGithub /></motion.a>
              <motion.a href="#" whileHover={{ scale: 1.2 }} className={styles.socialLink}><FaYoutube /></motion.a>
            </div>
            <div className={styles.rating}>
              <span className={styles.stars}><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></span>
              <span className={styles.ratingText}>Rating: 4.8 &middot; 214 reviews</span>
            </div>
          </div>

          {/* Center-Left Column: Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5 className="fs-5 fw-bold text-white mb-4">Quick Links</h5>
            <ul className="list-unstyled p-0 m-0 d-flex flex-column gap-3">
              <li><Link href="/" className={styles.link}>Home</Link></li>
              <li><Link href="/about" className={styles.link}>About Us</Link></li>
              <li><Link href="/contact" className={styles.link}>Contact</Link></li>
              <li><Link href="/careers" className={styles.link}>Careers</Link></li>
            </ul>
          </div>

          {/* Center-Right Column: Tools */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fs-5 fw-bold text-white mb-4">Tools</h5>
            <ul className="list-unstyled p-0 m-0 d-flex flex-column gap-3">
              <li><Link href="/tools" className={styles.link}>Tools</Link></li>
              <li><Link href="/services" className={styles.link}>Services</Link></li>
              <li><Link href="/privacy" className={styles.link}>Privacy Policy</Link></li>
              <li><Link href="/terms" className={styles.link}>Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Right Column: Partner */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fs-5 fw-bold text-white mb-4">Our Partner</h5>
            <GooglePartnerBadge />
          </div>
        </div>

        <div className="border-top pt-4 mt-5 text-center">
          <p>&copy; {new Date().getFullYear()} NextLabs.io. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}