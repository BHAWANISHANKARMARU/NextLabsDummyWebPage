"use client";
import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import styles from './BootstrapForm.module.css';

const BootstrapForm = () => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted 🚀\n" + JSON.stringify(formData, null, 2));
  };

  return (
    <div className={`${styles.contactPage} ${theme === 'light' ? styles.dark : ''}`}>
      <div className="container">
        <div className={`${styles.contactContainer}`}>
          <div className={styles.infoSide}>
            <h2 className="fw-bold">Get in Touch</h2>
            <p className={styles.infoText}>Our team is here to help. Contact us for any questions or to learn more about our services.</p>
            <div className={styles.infoItem}>
              <i className={`fa fa-map-marker ${styles.infoIcon}`}></i>
              <div>
                <h4>Address</h4>
                <p>198 West 21th Street, Suite 721 New York NY 10016</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <i className={`fa fa-envelope ${styles.infoIcon}`}></i>
              <div>
                <h4>Email</h4>
                <p><a href="mailto:info@yoursite.com">info@yoursite.com</a></p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <i className={`fa fa-phone ${styles.infoIcon}`}></i>
              <div>
                <h4>Phone</h4>
                <p><a href="tel://1234567920">+ 1235 2355 98</a></p>
              </div>
            </div>
          </div>
          <div className={styles.formSide}>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <div className={styles.formGroup}>
                    <input type="text" name="fullName" className={styles.formControl} placeholder=" " value={formData.fullName} onChange={handleChange} required />
                    <label className={styles.formLabel}>Full Name</label>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className={styles.formGroup}>
                    <input type="email" name="email" className={styles.formControl} placeholder=" " value={formData.email} onChange={handleChange} required />
                    <label className={styles.formLabel}>Email</label>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className={styles.formGroup}>
                    <input type="tel" name="phone" className={styles.formControl} placeholder=" " value={formData.phone} onChange={handleChange} required />
                    <label className={styles.formLabel}>Phone</label>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className={styles.formGroup}>
                    <input type="text" name="company" className={styles.formControl} placeholder=" " value={formData.company} onChange={handleChange} />
                    <label className={styles.formLabel}>Company</label>
                  </div>
                </div>
              </div>
              <div className={styles.formGroup}>
                <input type="text" name="subject" className={styles.formControl} placeholder=" " value={formData.subject} onChange={handleChange} required />
                <label className={styles.formLabel}>Subject</label>
              </div>
              <div className={styles.formGroup}>
                <textarea name="message" className={`${styles.formControl} ${styles.textarea}`} placeholder=" " value={formData.message} onChange={handleChange} required></textarea>
                <label className={styles.formLabel}>Message</label>
              </div>
              <button type="submit" className={`btn ${styles.submitButton}`}>Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BootstrapForm;
