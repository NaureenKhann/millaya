'use client';

import styles from './Footer.module.css';

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topRow}>
          {/* Logo & Vision */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoMain}>MILAAYA</span>
              <span className={styles.logoSub}>EMBROIDERIES</span>
            </div>
            <p className={styles.tagline}>
              Defining the aesthetics of couture embroidery through passion and meticulous artisanship.
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.linksCol}>
            <h4>Exploration</h4>
            <ul className={styles.linkList}>
              <li><a href="#hero">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#collections">Collections</a></li>
              <li><a href="#craftsmanship">Craftsmanship</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Contacts */}
          <div className={styles.linksCol}>
            <h4>Ateliers</h4>
            <ul className={styles.linkList}>
              <li>info@milaayaembroideries.com</li>
              <li>+91 (22) 1234 5678</li>
              <li>Mumbai Head Atelier, India</li>
            </ul>
          </div>

          {/* Socials */}
          <div className={styles.linksCol}>
            <h4>Connect</h4>
            <ul className={styles.linkList}>
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">Pinterest</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Bottom Row */}
        <div className={styles.bottomRow}>
          <p className={styles.copy}>
            &copy; {new Date().getFullYear()} Milaaya Embroideries. All rights reserved.
          </p>
          
          <button onClick={handleBackToTop} className={styles.backToTop}>
            <span>Back To Top</span>
            <span className={styles.arrow}>↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
