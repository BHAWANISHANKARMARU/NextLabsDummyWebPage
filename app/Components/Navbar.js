'use client';
import Link from 'next/link';
import styles from './Navbar.module.css';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext'; // Use the context

const Navbar = () => {
  const { theme, setTheme } = useTheme(); // Get theme from context

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  // No longer need local useState or useEffect

  return (
    <nav className={`navbar navbar-expand-lg ${theme === 'dark' ? 'navbar-dark' : 'navbar-red'} ${styles.navbar} ${styles[theme]}`}>
      <div className="container-fluid">
        <Link href="/" className={`navbar-brand ${styles.brand}`}>
            NextLabs
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <div className={styles.navLinksContainer}>
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link href="/" className={`nav-link ${styles.navLink}`}>
                  Home
                </Link> 
              </li>
              <li className="nav-item">
                <Link href="/about" className={`nav-link ${styles.navLink}`}>
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/services" className={`nav-link ${styles.navLink}`}>
                  Services
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/contact" className={`nav-link ${styles.navLink}`}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="d-flex align-items-center">
            <button onClick={toggleTheme} className={styles.themeToggleButton}>
              {theme === 'dark' ? <FaSun /> : <FaMoon />}
            </button>
            <button className={`btn ${styles.searchButton}`} type="submit">
                Schedule a Demo
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
