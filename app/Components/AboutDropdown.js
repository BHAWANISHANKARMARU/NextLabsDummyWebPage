'use client';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Dropdown.module.css';
import { Users, Briefcase, AtSign, Newspaper } from 'lucide-react';
import screen1 from '../assets/aboutSection1.png';
import screen2 from '../assets/aboutsection2.jpg';

const iconMap = {
  "About Us": <Users />,
  "Career": <Briefcase />,
  "Contact Us": <AtSign />,
  "Blogs": <Newspaper />,
};

const featuredImages = [screen1, screen2];

const AboutDropdown = ({ data }) => {
  const filteredSections = data.sections.filter(section => section.title !== 'Career');
  const blogsSection = data.sections.find(section => section.title === 'Blogs');

  return (
    <div className={styles.megaMenu}>
      <div className={styles.mainLinks}>
        {filteredSections.slice(0, 3).map((section, index) => (
          <Link href={section.title === 'About Us' ? '/about-us' : section.title === 'Contact Us' ? '/contact-us' : section.title==='Blogs' ? '/blogs': "#"} key={index} className={styles.mainLinkItem}>
            <div className={styles.icon}>{iconMap[section.title]}</div>
            <div>
              <h5>{section.title}</h5>
              <p>{section.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>
      {blogsSection && (
        <div className={styles.featuredContent}>
          <h5><Newspaper size={20} style={{marginRight: '10px'}}/>{blogsSection.title}</h5>
          <p>{blogsSection.subtitle}</p>
          <div className={styles.featuredItems}>
            {blogsSection.featured.map((item, index) => (
                            <Link href="/" key={index} className={styles.featuredItem}>
                <Image src={featuredImages[index]} alt={item.title} width={1000} height={1000} quality={100} />
                <div>
                  <p>{item.title}</p>
                  <span>{item.cta} &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AboutDropdown;
