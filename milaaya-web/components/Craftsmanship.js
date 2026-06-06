'use client';

import { useEffect, useRef } from 'react';
import styles from './Craftsmanship.module.css';

const steps = [
  {
    num: 'I',
    title: 'The Blueprint',
    desc: 'Each custom embroidery starts with a hand-drawn artwork, transferring onto fabric using classical stenciling methods.',
  },
  {
    num: 'II',
    title: 'Mounting & Framing',
    desc: 'The luxury silk or organza is stretched tightly across bespoke wooden frames, setting a precise canvas for execution.',
  },
  {
    num: 'III',
    title: 'The Embroidery Process',
    desc: 'Highly skilled master artisans (Karigars) sew each sequin, pearl, bead, and bullion wire manually, thread by thread.',
  },
  {
    num: 'IV',
    title: 'Haute Finishing',
    desc: 'The panels are carefully checked under magnifying lenses, finished, backing-removed, and readied for couture mounting.',
  },
];

export default function Craftsmanship() {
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
    <section id="craftsmanship" ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={`${styles.reveal} ${styles.header}`}>
          <span className={styles.subtitle}>OUR TECHNIQUE</span>
          <h2 className={styles.title}>
            The Art of <span className="text-gold">Craftsmanship</span>
          </h2>
          <div className="luxury-divider">
            <div className="luxury-divider-diamond" />
          </div>
        </div>

        <div className={styles.stepsGrid}>
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className={`${styles.reveal} glass-card ${styles.stepCard}`}
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className={styles.stepHeader}>
                <span className={styles.stepNum}>{step.num}</span>
                <div className={styles.stepBar} />
              </div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
