'use client';
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from 'framer-motion';
import styles from "@/app/Components/OurServicesSection.module.css";
import { FaStore, FaBullhorn, FaSearch, FaYoutube } from "react-icons/fa";
import { useTheme } from "@/app/context/ThemeContext";

const marketingServices = [
  {
    title: "App Store Optimization",
    description: "Improve your impressions, click throughs and conversions with our app store optimization service.",
    icon: FaStore,
    details: [
      "Keyword Optimization",
      "Screenshot & Icon Design",
      "A/B Testing",
      "Conversion Rate Optimization",
    ],
  },
  {
    title: "Paid Campaigns",
    description: "Acquire the right users, reduce costs and do much more. Our customers rate us as one of the top app marketing companies.",
    icon: FaBullhorn,
    details: [
      "Apple Search Ads",
      "Google App Campaigns",
      "Social Media Ads",
      "Performance Tracking",
    ],
  },
  {
    title: "Search Engine Optimization",
    description: "We bring a lot of tech into SEO. These tool runs aggregations on billions of data points to drive results.",
    icon: FaSearch,
    details: [
      "Technical SEO Audits",
      "Content Strategy",
      "Link Building",
      "Local & Global SEO",
    ],
  },
  {
    title: "YouTube Optimization",
    description: "We provide the best toolset for marketers to get the most out of their video content on YouTube.",
    icon: FaYoutube,
    details: [
      "Video SEO",
      "Channel Growth Strategy",
      "Thumbnail & Title Optimization",
      "Audience Engagement",
    ],
  },
];

export default function OurServicesSection() {
  const { theme } = useTheme();
  const [selectedService, setSelectedService] = useState(marketingServices[0]);
  const [trackerStyle, setTrackerStyle] = useState({});
  const listContainerRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const selectedIndex = marketingServices.findIndex(s => s.title === selectedService.title);
    const selectedItem = itemRefs.current[selectedIndex];
    if (selectedItem && listContainerRef.current) { 
      const containerRect = listContainerRef.current.getBoundingClientRect();
      const itemRect = selectedItem.getBoundingClientRect();
      const left = itemRect.left - containerRect.left + itemRect.width / 2 - 5; // 5 is half the tracker width
      const top = itemRect.bottom - containerRect.top - 5; // 5 is half the tracker height
      setTrackerStyle({ transform: `translate(${left}px, ${top}px)` });
    }
  }, [selectedService]);

  const handleServiceClick = (service, index) => {
    setSelectedService(service);
    const selectedItem = itemRefs.current[index];
    if (selectedItem && listContainerRef.current) {
      const containerRect = listContainerRef.current.getBoundingClientRect();
      const itemRect = selectedItem.getBoundingClientRect();
      const left = itemRect.left - containerRect.left + itemRect.width / 2 - 5;
      const top = itemRect.bottom - containerRect.top - 5;
      setTrackerStyle({ transform: `translate(${left}px, ${top}px)` });
    }
  };

  return (
    <div className={styles.sectionContainer}>
      <div className="container">
        <h2 className={styles.sectionTitle}>Our Services</h2>
        <div className="row g-5 justify-content-center">

          {/* Left Side – Service List */}
          <div className="col-lg-5">
            <div className={styles.serviceListContainer} ref={listContainerRef}>
            <div className={styles.clickTracker} style={trackerStyle} />
              {marketingServices.map((service, index) => {
                const IconComponent = service.icon;
                const isSelected = selectedService.title === service.title;
                return (
                  <motion.div
                    key={service.title}
                    ref={el => itemRefs.current[index] = el}
                    className={styles.serviceItem}
                    onClick={() => handleServiceClick(service, index)}
                    whileHover={{ x: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {isSelected && (
                      <motion.div
                        className={styles.activeServicePill}
                        layoutId="activeServicePill"
                        transition={{ duration: 0.5, type: "spring" }}
                      />
                    )}
                    <div className="d-flex align-items-center position-relative">
                      <div className={`p-3 rounded me-3 ${isSelected ? 'bg-primary-subtle text-primary' : (theme === 'light' ? 'bg-white shadow' : 'bg-body-secondary')}`}>
                        <IconComponent size={24} />
                      </div>
                      <h5 className={`fw-semibold mb-0 ${isSelected ? 'text-primary' : (theme === 'dark' ? 'text-muted' : 'text-dark')}`}>
                        {service.title}
                      </h5>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Side - Content Panel */}
          <div className="col-lg-7 ">
            <motion.div 
              className={`${styles.contentPanel} h-100 p-5 rounded-4 ${theme === 'light' ? 'bg-primary-subtle shadow' : 'bg-dark border border-secondary'} d-flex flex-column justify-content-center`}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedService.title}
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: -2, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="d-flex flex-column gap-5"
                >
                  <div className="d-flex align-items-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 2, scale: 1 }}
                      className="p-3 rounded me-3 bg-primary text-white">
                      {(() => {
                        const IconComponent = selectedService.icon;
                        return <IconComponent size={24} />;
                      })()}
                     </motion.div>
                    <h3 className={`fw-bold mb-0 ${theme === 'dark' ? 'text-light' : 'text-dark'}`}>{selectedService.title}</h3>
                  </div>
                  <p className={theme === 'light' ? 'text-dark' : 'text-light'} >{selectedService.description}</p>
                  <div className="row g-4">
                    {selectedService.details.map((detail, index) => (
                      <div key={index} className="col-md-6">
                        <div className="d-flex align-items-center">
                          <div className="d-inline-flex align-items-center justify-content-center flex-shrink-0 me-3 text-white bg-primary rounded-circle" style={{ width: '24px', height: '24px' }}>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <span className={theme === 'dark' ? 'text-light' : 'text-dark'}>{detail}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>

        </div>
      </div>
    </div>
  );
}