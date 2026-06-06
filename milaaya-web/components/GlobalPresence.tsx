'use client';

import { useEffect, useRef } from 'react';
import styles from './GlobalPresence.module.css';

const cities = [
  { name: 'Mumbai', role: 'Head Design Atelier & Production', coords: '18.9220° N, 72.8347° E' },
  { name: 'New York', role: 'Showroom & Client Relations', coords: '40.7128° N, 74.0060° W' },
  { name: 'Paris', role: 'Couture Collaboration Office', coords: '48.8566° N, 2.3522° E' },
  { name: 'Milan', role: 'Textile Sourcing & Representative', coords: '45.4642° N, 9.1900° E' },
];

export default function GlobalPresence() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
    <section id="presence" ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={`${styles.reveal} ${styles.header}`}>
          <span className={styles.subtitle}>OUR FOOTPRINT</span>
          <h2 className={styles.title}>
            Global <span className="text-gold">Ateliers</span>
          </h2>
          <div className="luxury-divider">
            <div className="luxury-divider-diamond" />
          </div>
        </div>

        <div className={styles.grid}>
          {cities.map((city, idx) => (
            <div
              key={city.name}
              className={`${styles.reveal} glass-card ${styles.cityCard}`}
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.cityNum}>0{idx + 1}</span>
                <span className={styles.coords}>{city.coords}</span>
              </div>
              <h3 className={styles.cityName}>{city.name}</h3>
              <p className={city.role.includes('Head') ? styles.roleMain : styles.role}>{city.role}</p>
              <div className={styles.connectorPulse} />
            </div>
          ))}
        </div>

        {/* Abstract World Map Wireframe */}
        <div className={`${styles.reveal} ${styles.mapContainer}`}>
          <div className={styles.mapLines}>
            <div className={styles.mapDot + ' ' + styles.mumbai} data-city="Mumbai" />
            <div className={styles.mapDot + ' ' + styles.newyork} data-city="New York" />
            <div className={styles.mapDot + ' ' + styles.paris} data-city="Paris" />
            <div className={styles.mapDot + ' ' + styles.milan} data-city="Milan" />
            
            {/* Thread connections will overlay here physically via ThreeJS Canvas */}
          </div>
        </div>
      </div>
    </section>
  );
}
