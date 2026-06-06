'use client';

import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Founders', href: '#founders' },
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Ateliers', href: '#presence' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (label: string, href: string) => {
    setActiveLink(label);
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo */}
        <a href="#hero" className={styles.logo} onClick={() => setActiveLink('Home')}>
          <span className={styles.logoMain}>MILAAYA</span>
          <span className={styles.logoSub}>EMBROIDERIES</span>
        </a>

        {/* Desktop Links */}
        <ul className={styles.links}>
          {navLinks.map((link) => (
            <li key={link.label}>
              <button
                className={`${styles.link} ${activeLink === link.label ? styles.active : ''}`}
                onClick={() => handleNavClick(link.label, link.href)}
              >
                {link.label}
                <span className={styles.linkUnderline} />
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className={styles.cta}
          onClick={() => handleNavClick('Contact', '#contact')}
        >
          <span>Get In Touch</span>
        </a>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}>
        {navLinks.map((link, i) => (
          <button
            key={link.label}
            className={styles.mobileLink}
            style={{ transitionDelay: `${i * 0.06}s` }}
            onClick={() => handleNavClick(link.label, link.href)}
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

