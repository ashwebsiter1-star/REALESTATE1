"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import styles from './SignatureSelector.module.css';

const OPTIONS = [
  { id: '01', title: 'A HOME', type: 'home', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '02', title: 'A VILLA', type: 'villa', image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '03', title: 'LAND', type: 'land', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '04', title: 'COMMERCIAL PROPERTY', type: 'commercial', image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: '05', title: 'AGRICULTURAL INVESTMENT', type: 'plantation', image: 'https://images.unsplash.com/photo-1595804369527-3197607730e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
];

export function SignatureSelector() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState(OPTIONS[0].image);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Only run on desktop
    if (window.innerWidth < 1024) return;

    const imgContainer = imageContainerRef.current;
    if (!imgContainer) return;

    // Set up quickTo for smooth following
    const xTo = gsap.quickTo(imgContainer, "x", { duration: 0.8, ease: "power3" });
    const yTo = gsap.quickTo(imgContainer, "y", { duration: 0.8, ease: "power3" });

    const handleMouseMove = (e: MouseEvent) => {
      // Offset by half the width/height to center on cursor
      xTo(e.clientX - 200);
      yTo(e.clientY - 250);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const imgContainer = imageContainerRef.current;
    if (!imgContainer) return;

    if (isHovering && window.innerWidth >= 1024) {
      gsap.to(imgContainer, {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        ease: "power2.out"
      });
    } else {
      gsap.to(imgContainer, {
        scale: 0.96,
        opacity: 0,
        duration: 0.4,
        ease: "power2.out"
      });
    }
  }, [isHovering]);

  const handleRowEnter = (img: string) => {
    setActiveImage(img);
  };

  return (
    <section className={`section-padding ${styles.section}`} ref={containerRef}>
      <div className="container">
        <h2 className={styles.sectionTitle}>WHAT ARE YOU LOOKING FOR?</h2>
        
        <div 
          className={styles.rows}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {OPTIONS.map((opt) => (
            <Link 
              key={opt.id} 
              href={`/properties?type=${opt.type}`}
              className={styles.row}
              onMouseEnter={() => handleRowEnter(opt.image)}
            >
              <div className={styles.rowId}>{opt.id} —</div>
              <h3 className={styles.rowTitle}>{opt.title}</h3>
              <div className={styles.mobileThumb}>
                <Image src={opt.image} alt={opt.title} fill className={styles.thumbImg} />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Following Image Viewport for Desktop */}
      <div className={styles.followingImage} ref={imageContainerRef}>
        <Image 
          src={activeImage} 
          alt="Property Preview" 
          fill 
          className={styles.activeImg} 
        />
      </div>
    </section>
  );
}
