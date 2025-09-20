"use client";
import React from 'react';
import styles from './FaqSection.module.css';
import { useTheme } from '../context/ThemeContext';

const faqData = [
  {
    question: "Do you provide any free tools?",
    answer: "Yes, we do - with very high limits. Please visit our tools section, and request access for the same. We have tool for keyword ranking, review tracking, app intelligence, most helpful section, ML powered anomaly detection etc."
  },
  {
    question: "What results can I expect?",
    answer: "It depends on two things - the level of access we get, and the quality of basic app metrics like crashes/retention etc. If they are in the top Quartile of your peers - or even at the median, you could expect a significant spike in non-brand organic visibility."
  },
  {
    question: "We do it already in-house?",
    answer: "We've been into this for years, and we constantly design, maintain and build techncology around app discovery. Since 2016, we've been focusing on improving our ASO stack and lost count of algorithm changes. You could even A/B test and pick any broad set of keyword."
  },
  {
    question: "How can you help us with engagement or retention?",
    answer: "You'd need to integrate our SDK, or get us access to the raw data of your current Analytics tool. We may need 3-4 sessions with your team to understand your product and business objectives and scale things up from there."
  },
  {
    question: "I have bad vitals, what can I do?",
    answer: "We can help! We can perform a technical audit and provide recommendations to improve your app's performance and vitals."
  }
];

const FaqItem = ({ question, answer }) => {
  return (
    <div className={styles.faqItem}>
      <div className={styles.question}>
        <span>{question}</span>
        <span className={styles.icon}>+</span>
      </div>
      <div className={styles.answer}>
        <p>{answer}</p>
      </div>
    </div>
  );
};

const FaqSection = () => {
  const { theme } = useTheme();
  return (
    <div className={`${styles.faqSection} ${theme === 'dark' ? styles.dark : ''}`}>
      <div className="container">
        <h2 className="text-center mb-5">Frequently Asked Questions</h2>
        <div className={styles.faqList}>
          {faqData.map((faq, index) => (
            <FaqItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FaqSection;
