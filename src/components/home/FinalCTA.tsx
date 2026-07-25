"use client";

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import styles from './FinalCTA.module.css';

export function FinalCTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Restrained parallax
      gsap.to(imageRef.current, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      // Text reveal animation
      if (contentRef.current) {
        const elements = contentRef.current.children;
        gsap.fromTo(elements, 
          { y: 50, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 1, 
            stagger: 0.2, 
            ease: 'power3.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top center+=100',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.section} ref={containerRef}>
      <div className={styles.imageWrapper}>
        <Image 
          ref={imageRef}
          src="https://images.unsplash.com/photo-1613490908592-5d933bebd69e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
          alt="Luxury Property"
          fill
          className={styles.image}
        />
        <div className={styles.overlay}></div>
      </div>
      
      <div className={styles.content} ref={contentRef}>
        <h2 className={styles.title}>
          LET&apos;S FIND YOUR<br />
          <span className="expressive">NEXT PROPERTY.</span>
        </h2>
        <p className={styles.subtitle}>
          Tell us what you&apos;re looking for. We&apos;ll help you find the right opportunity.
        </p>
        
        <div className={styles.actions}>
          <Link href="/properties" className={styles.primaryBtn}>
            EXPLORE PROPERTIES
          </Link>
          <a href="https://wa.me/919989772009" target="_blank" rel="noopener noreferrer" className={styles.secondaryBtn}>
            WHATSAPP MGR
          </a>
        </div>
      </div>
    </section>
  );
}
