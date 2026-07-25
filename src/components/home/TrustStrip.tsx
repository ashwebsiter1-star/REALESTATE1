"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import { Shield, Home, MapPin, CheckCircle } from 'lucide-react';
import styles from './TrustStrip.module.css';

const TRUST_ITEMS = [
  { icon: Shield, text: 'LOCAL PROPERTY KNOWLEDGE' },
  { icon: Home, text: 'RESIDENTIAL + LAND' },
  { icon: MapPin, text: 'DIRECT SITE VISITS' },
  { icon: CheckCircle, text: 'CLEAR PROPERTY DETAILS' },
];

export function TrustStrip() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(`.${styles.trustItem}`,
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.1, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 90%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className={styles.trustStrip} ref={containerRef}>
      <div className={styles.container}>
        {TRUST_ITEMS.map((item, idx) => (
          <div key={idx} className={styles.trustItem}>
            <item.icon size={20} className={styles.icon} />
            <span className={styles.text}>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
