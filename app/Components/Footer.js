'use client';
import Link from 'next/link';
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useTheme } from "@/app/context/ThemeContext";
import styles from "./Footer.module.css";

// Floating Element Component
const FloatingElement = ({ style, size = 40, opacity = 0.05 }) => {
  const elementStyle = {
    position: 'absolute',
    width: `${size}px`,
    height: `${size}px`,
    background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
    borderRadius: '50%',
    opacity: opacity,
    ...style,
  };
  return <div style={elementStyle}></div>;
};

export default function Footer() {
  const { theme } = useTheme();

  const linkVariants = {
    hover: {
      color: "#8b5cf6", // Purple color from gradient
    }
  };

  const MotionLink = motion(Link);

  return (
    <footer 
      className={`${styles.footerContainer} py-5 position-relative overflow-hidden ${theme === 'light' ? 'text-dark' : 'text-light'}`}
    >
      <style jsx global>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
      `}</style>

      {/* Floating Elements */}
      <FloatingElement style={{ top: '10%', left: '5%', animation: 'float 6s ease-in-out infinite' }} size={50} opacity={0.07} />
      <FloatingElement style={{ top: '60%', left: '50%', animation: 'float 8s ease-in-out infinite' }} size={40} opacity={0.05} />
      <FloatingElement style={{ top: '20%', right: '5%', animation: 'float 10s ease-in-out infinite' }} size={60} opacity={0.08} />
      <FloatingElement style={{ bottom: '15%', left: '20%', animation: 'float 7s ease-in-out infinite' }} size={45} opacity={0.06} />
      <FloatingElement style={{ bottom: '5%', right: '15%', animation: 'float 9s ease-in-out infinite' }} size={55} opacity={0.09} />

      <div className="container">
        <div className="row">
          {/* Left Section: About */}
          <div className="col-lg-4 text-center text-lg-start mb-4 mb-lg-0">
            <h3 className="fw-bold text-uppercase mb-3">NextLabs.io</h3>
            <p className={theme === 'light' ? 'text-muted' : 'text-light'}>
              Data-driven solutions to skyrocket your app&apos; success.
            </p>
          </div>

          {/* Center Section: Links */}
          <div className="col-lg-4 mb-4 mb-lg-0">
            <div className="row">
              <div className="col-6 text-center">
                <h5 className="text-uppercase fw-bold mb-3">Quick Links</h5>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <MotionLink href="/" className={theme === 'light' ? 'text-dark' : 'text-light'} variants={linkVariants} whileHover="hover">Home</MotionLink>
                  </li>
                  <li className="mb-2">
                    <MotionLink href="/about" className={theme === 'light' ? 'text-dark' : 'text-light'} variants={linkVariants} whileHover="hover">About Us</MotionLink>
                  </li>
                  <li className="mb-2">
                    <MotionLink href="/services" className={theme === 'light' ? 'text-dark' : 'text-light'} variants={linkVariants} whileHover="hover">Services</MotionLink>
                  </li>
                  <li>
                    <MotionLink href="/contact" className={theme === 'light' ? 'text-dark' : 'text-light'} variants={linkVariants} whileHover="hover">Contact</MotionLink>
                  </li>
                </ul>
              </div>
              <div className="col-6 text-center">
                <h5 className="text-uppercase fw-bold mb-3">Legal</h5>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <MotionLink href="/privacy" className={theme === 'light' ? 'text-dark' : 'text-light'} variants={linkVariants} whileHover="hover">Privacy</MotionLink>
                  </li>
                  <li>
                    <MotionLink href="/terms" className={theme === 'light' ? 'text-dark' : 'text-light'} variants={linkVariants} whileHover="hover">Terms</MotionLink>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Section: Social Media */}
          <div className="col-lg-4 text-center text-lg-end">
            <h5 className="text-uppercase fw-bold mb-3">Follow Us</h5>
            <div className="d-flex justify-content-center justify-content-lg-end">
              <motion.a href="#" className={`me-3 fs-4 ${theme === 'light' ? 'text-dark' : 'text-light'}`} variants={linkVariants} whileHover="hover"><FaTwitter /></motion.a>
              <motion.a href="#" className={`me-3 fs-4 ${theme === 'light' ? 'text-dark' : 'text-light'}`} variants={linkVariants} whileHover="hover"><FaLinkedin /></motion.a>
              <motion.a href="#" className={`me-3 fs-4 ${theme === 'light' ? 'text-dark' : 'text-light'}`} variants={linkVariants} whileHover="hover"><FaGithub /></motion.a>
              <motion.a href="#" className={`fs-4 ${theme === 'light' ? 'text-dark' : 'text-light'}`} variants={linkVariants} whileHover="hover"><FaYoutube /></motion.a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`border-top ${theme === 'light' ? 'border-dark' : 'border-secondary'} pt-4 mt-5 text-center`}>
          <p className={theme === 'light' ? 'text-muted' : 'text-light'}>&copy; {new Date().getFullYear()} NextLabs.io. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}