'use client';

import { useEffect, useRef } from 'react';
import styles from './About.module.css';

export default function About() {
  const sectionRef = useRef(null);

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

  return (
    <section id="about" ref={sectionRef} className={styles.section}>
      <div className={styles.bgGlow} />
      
      <div className={styles.container}>
        <div className={`${styles.reveal} ${styles.header}`}>
          <span className={styles.subtitle}>WHO WE ARE</span>
          <h2 className={styles.title}>
            The Legacy of <span className="text-gold">Milaaya</span>
          </h2>
          <div className="luxury-divider">
            <div className="luxury-divider-diamond" />
          </div>
        </div>

        <div className={styles.grid}>
          {/* 3D Effect Card */}
          <div className={`${styles.reveal} ${styles.cardWrapper}`}>
            <div className={`glass-card ${styles.card}`}>
              <div className={styles.cardContent}>
                <div className={styles.cardGlow} />
                <span className={styles.cardBadge}>ATELIER DE COUTURE</span>
                <h3>Exquisite Craftsmanship</h3>
                <p>
                  Milaaya portrays itself through its exotic collection of hand embroideries and beading. 
                  We believe in standing out from the rest by adhering to superior quality standards and 
                  crafting unique designs and styles that speak to global luxury.
                </p>
                <div className={styles.stats}>
                  <div className={styles.statItem}>
                    <span className={styles.statNumber}>100%</span>
                    <span className={styles.statLabel}>Handmade Art</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statNumber}>Exotic</span>
                    <span className={styles.statLabel}>Beading</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={`${styles.reveal} ${styles.info}`}>
            <h4 className={styles.infoTitle}>Redefining Embroidery Standards</h4>
            <p className={styles.infoText}>
              Every bead, thread, and sequin is placed with meticulous precision. Milaaya represents a 
              harmony of ancient artisanal techniques and modern, cutting-edge haute couture aesthetics.
            </p>
            <p className={styles.infoText}>
              Our collaborative team works closely with leading global fashion houses to turn complex 
              artistic visions into luxury garments. We treat fabric as a canvas for premium dimensional textures.
            </p>
            <div className={styles.btnArea}>
              <a href="#collections" className="btn-luxury">
                <span>View Collections</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
