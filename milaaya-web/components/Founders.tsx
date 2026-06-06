'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './Founders.module.css';

export default function Founders() {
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
    <section id="founders" ref={sectionRef} className={styles.section}>
      <div className={styles.bgGlow} />

      <div className={styles.container}>
        <div className={`${styles.reveal} ${styles.header}`}>
          <span className={styles.subtitle}>LEADERSHIP VISION</span>
          <h2 className={styles.title}>
            Meet Our <span className="text-gold">Founders</span>
          </h2>
          <div className="luxury-divider">
            <div className="luxury-divider-diamond" />
          </div>
        </div>

        <div className={styles.grid}>
          {/* Left: Premium framed portrait */}
          <div className={`${styles.reveal} ${styles.portraitArea}`}>
            <div className={styles.frameDecoration}>
              <div className={styles.outerBorder} />
              <div className={styles.innerBorder} />
              <div className={styles.cornerDot + ' ' + styles.tl} />
              <div className={styles.cornerDot + ' ' + styles.tr} />
              <div className={styles.cornerDot + ' ' + styles.bl} />
              <div className={styles.cornerDot + ' ' + styles.br} />
              
              <div className={styles.imageWrapper}>
                <Image
                  src="/images/gayatri.png"
                  alt="Gayatri Khanna - CEO and Director, Milaaya Embroideries"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.portraitImg}
                  priority
                />
                <div className={styles.portraitOverlay} />
              </div>
            </div>
            <div className={styles.portraitNameplate}>
              <h3>GAYATRI KHANNA</h3>
              <p>CEO & Director, Milaaya Embroideries</p>
            </div>
          </div>

          {/* Right: Rich bio & Vision */}
          <div className={`${styles.reveal} ${styles.bioArea}`}>
            <h3 className={styles.bioTitle}>Empowering Tradition, Inspiring Design</h3>
            <p className={styles.bioText}>
              <strong>Gayatri Khanna</strong>, the dynamic CEO and Director of Milaaya Embroideries, is a visionary leader with a Bachelor's degree in Entrepreneurial Studies and Marketing from Babson College, Massachusetts. Her journey into the world of fashion began in New York, where she honed her skills while working with renowned garment companies and later as a discerning buyer for designer wear at Saks Fifth Avenue.
            </p>
            <p className={styles.bioText}>
              Fuelled by her passion for fashion and armed with invaluable industry experience, Gayatri embarked on her entrepreneurial journey to establish Milaaya Embroideries. Her hands-on approach and keen eye for creativity permeate every facet of the business, from the inception of innovative designs to ensuring a streamlined and ethical manufacturing process.
            </p>
            <p className={styles.bioText}>
              Beyond business development, Gayatri remains at the forefront of technological advancements, driving the company towards continued growth and success. Deeply committed to philanthropy, she actively engages in initiatives aimed at empowering and uplifting artisans within the community, epitomizing the creative and socially responsible ethos of Milaaya.
            </p>
            
            <div className={styles.quoteBlock}>
              <span className={styles.quoteMark}>“</span>
              <p className={styles.quoteText}>
                We treat fabric as a canvas for premium dimensional textures, bridging the gap between ancient heritage and global haute couture.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
