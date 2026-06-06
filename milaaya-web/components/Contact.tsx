'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  const sectionRef = useRef(null);
  const [formState, setFormState] = useState({ name: '', email: '', query: 'Couture', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.active);
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = sectionRef.current?.querySelectorAll(`.${styles.reveal}`);
    elements?.forEach((el) => observer.observe(el));

    return () => {
      elements?.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', query: 'Couture', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" ref={sectionRef} className={styles.section}>
      <div className={styles.bgGlow} />

      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Contact Details */}
          <div className={`${styles.reveal} ${styles.info}`}>
            <span className={styles.subtitle}>GET IN TOUCH</span>
            <h2 className={styles.title}>
              Begin Your <span className="text-gold">Creation</span>
            </h2>
            <div className={styles.divider} />
            <p className={styles.desc}>
              Collaborate with us to translate your custom design concepts into hand-crafted luxury. 
              Our design atelier works with international couturiers and luxury brands worldwide.
            </p>

            <div className={styles.contactDetails}>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Atelier Address</span>
                <span className={styles.detailVal}>Milaaya Embroideries, Mumbai, India</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Inquiries</span>
                <span className={styles.detailVal}>info@milaayaembroideries.com</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Global Representation</span>
                <span className={styles.detailVal}>Mumbai · New York · Paris · Milan</span>
              </div>
            </div>
          </div>

          {/* Luxury Form */}
          <div className={`${styles.reveal} ${styles.formWrapper}`}>
            <div className={`glass-card ${styles.formCard}`}>
              {submitted ? (
                <div className={styles.successMessage}>
                  <div className={styles.successIcon}>✓</div>
                  <h3>Message Transmitted</h3>
                  <p>Our couture representative will connect with you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>Full Name</label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Jean Laurent"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>Email Address</label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="e.g. jean@couture.com"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="query" className={styles.label}>Embroidery Preference</label>
                    <select
                      id="query"
                      value={formState.query}
                      onChange={(e) => setFormState({ ...formState, query: e.target.value })}
                      className={styles.select}
                    >
                      <option value="Couture">Haute Couture</option>
                      <option value="Beading">Exotic Beading</option>
                      <option value="Pret">Prêt-à-Porter</option>
                      <option value="Custom">Custom Order</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="message" className={styles.label}>Your Vision</label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell us about your custom project..."
                      className={styles.textarea}
                    />
                  </div>

                  <button type="submit" className="btn-luxury-filled">
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
