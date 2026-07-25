"use client";

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <h2 className={styles.logo}>MGR Real Estate</h2>
            <p className={styles.tagline}>Property in and around Rajahmundry.</p>
          </div>
          
          <div className={styles.navGrid}>
            <div className={styles.navColumn}>
              <h4 className={styles.navTitle}>Explore</h4>
              <Link href="/properties" className={styles.navLink}>Properties</Link>
              <Link href="/locations" className={styles.navLink}>Locations</Link>
              <Link href="/about" className={styles.navLink}>About MGR</Link>
            </div>
            <div className={styles.navColumn}>
              <h4 className={styles.navTitle}>Categories</h4>
              <Link href="/properties?type=home" className={styles.navLink}>Homes</Link>
              <Link href="/properties?type=land" className={styles.navLink}>Land</Link>
              <Link href="/properties?type=commercial" className={styles.navLink}>Commercial</Link>
            </div>
          </div>
          
          <div className={styles.contact}>
            <h4 className={styles.navTitle}>Contact</h4>
            <a href="tel:+919989772009" className={styles.phone}>+91 99897 72009</a>
            <Link href="/contact" className={styles.btn}>
              Get in Touch <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} MGR Real Estate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
