import Image from 'next/image';
import styles from './GooglePartnerBadge.module.css';
import { FaExternalLinkAlt } from 'react-icons/fa';

export default function GooglePartnerBadge() {
  return (
    <div className={styles.badge}>
      <a href="#" className={styles.externalLink}>
        <FaExternalLinkAlt />
      </a>
      <div className={styles.logoContainer}>
        <Image
          src="/google-icon-logo-svgrepo-com.svg"
          alt="Google Logo"
          width={80}
          height={80}
        />
      </div>
      <p className={styles.partnerText}>Google Partner</p>
      <div className={styles.premierStrip}>
        <p>PREMIER 2025</p>
      </div>
    </div>
  );
}