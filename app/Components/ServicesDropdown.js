
'use client';
import Link from 'next/link';
import styles from './Dropdown.module.css';
import { LayoutPanelTop, SearchCode, BadgePercent, Clapperboard } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import screen1 from '../assets/servicesSEctionimage.svg';

const iconMap = {
  "App Store Optimization": <LayoutPanelTop />,
  "Search Engine Optimization": <SearchCode />,
  "Paid Campaigns": <BadgePercent />,
  "Youtube Optimization": <Clapperboard />,
};

const ServicesDropdown = ({ data }) => {
  const [featuredService, setFeaturedService] = useState(data.services[0]);

  return (
    <div className={styles.megaMenu}>
      <div className={styles.mainLinks}>
        {data.services.map((service, index) => (
          <Link href={service.link} key={index} className={styles.mainLinkItem} onMouseEnter={() => setFeaturedService(service)}>
            <div className={styles.icon}>{iconMap[service.title]}</div>
            <div>
              <h5>{service.title}</h5>
              <p>{service.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className={styles.featuredContent}>
        <Image src={screen1} alt="Featured Service" className={styles.featuredImage} />
        <p className={styles.featuredDescription}>{featuredService.description}</p>
        <Link href="#" className={styles.ctaButton}>
          {data.cta}
        </Link>
      </div>
    </div>
  );
};

export default ServicesDropdown;
