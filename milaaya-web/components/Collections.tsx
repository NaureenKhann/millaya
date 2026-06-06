'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from './Collections.module.css';

const collectionsData = [
  {
    id: 1,
    title: 'Haute Couture',
    desc: 'Intricate and custom hand embroidery featuring fine gold bullion wires, sparkling crystals, and three-dimensional thread-work.',
    image: '/images/collection_1.png',
    tag: 'Bullion & Threadwork',
  },
  {
    id: 2,
    title: 'Exotic Beading',
    desc: 'A symphonic array of pearls, cut beads, bugles, and sequins meticulously sewn onto sheer organza and rich velvets.',
    image: '/images/collection_2.png',
    tag: 'Pearl & Sequin Art',
  },
  {
    id: 3,
    title: 'Prêt-à-Porter Luxury',
    desc: 'Contemporary luxury patterns designed for global designer wear, balancing ancient artisanal techniques and modern aesthetics.',
    image: '/images/collection_3.png',
    tag: 'Modern Classics',
  },
];

export default function Collections() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
    <section id="collections" ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={`${styles.reveal} ${styles.header}`}>
          <span className={styles.subtitle}>CURATED SELECTION</span>
          <h2 className={styles.title}>
            Exquisite <span className="text-gold">Collections</span>
          </h2>
          <div className="luxury-divider">
            <div className="luxury-divider-diamond" />
          </div>
        </div>

        {/* Large Interactive Showcase */}
        <div className={`${styles.reveal} ${styles.showcaseGrid}`}>
          <div className={styles.leftCol}>
            <div className={styles.sliderNav}>
              {collectionsData.map((item, index) => (
                <button
                  key={item.id}
                  className={`${styles.navItem} ${activeIndex === index ? styles.navActive : ''}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className={styles.navNum}>0{index + 1}</span>
                  <div className={styles.navText}>
                    <h4>{item.title}</h4>
                    <p>{item.tag}</p>
                  </div>
                  <div className={styles.navBar} />
                </button>
              ))}
            </div>
          </div>

          <div className={styles.rightCol}>
            <div className={`glass-card ${styles.viewer}`}>
              <div className={styles.imageWrapper}>
                <Image
                  src={collectionsData[activeIndex].image}
                  alt={collectionsData[activeIndex].title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.mainImage}
                  priority
                />
                <div className={styles.imageOverlay} />
              </div>
              <div className={styles.viewerDetails}>
                <span className={styles.itemTag}>{collectionsData[activeIndex].tag}</span>
                <h3>{collectionsData[activeIndex].title}</h3>
                <p>{collectionsData[activeIndex].desc}</p>
                <div className={styles.actionRow}>
                  <button className="btn-luxury-filled">
                    <span>Inquire Design</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
