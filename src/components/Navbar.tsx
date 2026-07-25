"use client";

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Search, Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';
import { gsap } from 'gsap';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial stagger animation
    gsap.fromTo(`.${styles.navItem}`, 
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
    );
    
    gsap.fromTo(`.${styles.logo}`, 
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }
    );
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  return (
    <header ref={navRef} className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoMark}>MGR</span>
          <span className={styles.logoText}>Real Estate</span>
        </Link>
        
        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          <Link href="/" className={styles.navItem} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/properties" className={styles.navItem} onClick={() => setMenuOpen(false)}>Properties</Link>
          <Link href="/locations" className={styles.navItem} onClick={() => setMenuOpen(false)}>Locations</Link>
          <Link href="/about" className={styles.navItem} onClick={() => setMenuOpen(false)}>About</Link>
        </nav>
        
        <div className={styles.actions}>
          <button className={`${styles.actionBtn} ${styles.navItem}`} aria-label="Search">
            <Search size={20} />
          </button>
          <Link href="/contact" className={`${styles.btn} ${styles.navItem}`}>
            Get in Touch
          </Link>
          <button 
            className={styles.mobileMenuBtn} 
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
