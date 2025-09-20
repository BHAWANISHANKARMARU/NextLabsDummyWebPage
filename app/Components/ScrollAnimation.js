'use client';

import { motion } from 'framer-motion';

const ScrollAnimation = ({ children }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ amount: 0.2 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      variants={{
        hidden: { opacity: 0, y: 50, scale: 0.9 },
        visible: { opacity: 1, y: 0, scale: 1 },
      }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollAnimation;
