"use client";

import { useState, useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import styles from './DiscoverySection.module.css';
import Link from 'next/link';

const CATEGORIES = [
  { 
    id: 'homes', 
    title: 'HOMES', 
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    link: '/properties?type=home'
  },
  { 
    id: 'land', 
    title: 'LAND', 
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    link: '/properties?type=land'
  },
  { 
    id: 'commercial', 
    title: 'COMMERCIAL', 
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    link: '/properties?type=commercial'
  },
  { 
    id: 'investments', 
    title: 'INVESTMENTS', 
    image: 'https://images.unsplash.com/photo-1595804369527-3197607730e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    link: '/properties?type=invest'
  }
];

export function DiscoverySection() {
  const [activeImg, setActiveImg] = useState(CATEGORIES[0].image);
  const imgRef = useRef<HTMLImageElement>(null);
  
  const handleMouseEnter = (image: string) => {
    if (activeImg === image) return;
    
    // Simple crossfade
    gsap.to(imgRef.current, {
      opacity: 0.5,
      duration: 0.15,
      onComplete: () => {
        setActiveImg(image);
        gsap.to(imgRef.current, { opacity: 1, duration: 0.2 });
      }
    });
  };

  return (
    <section className="section-padding">
      <div className={`container ${styles.layout}`}>
        <div className={styles.left}>
          <h2 className={styles.title}>
            Find property<br />
            without the noise.
          </h2>
          <p className={styles.subtitle}>
            Whether you&apos;re searching for a home, farmland or your next investment, explore opportunities based on what actually matters.
          </p>
        </div>
        
        <div className={styles.right}>
          <div className={styles.tiles}>
            {CATEGORIES.map((cat) => (
              <Link 
                href={cat.link}
                key={cat.id} 
                className={styles.tile}
                onMouseEnter={() => handleMouseEnter(cat.image)}
              >
                <div className={styles.tileContent}>
                  <h3 className={styles.tileTitle}>{cat.title}</h3>
                  <div className={styles.tileIcon}>
                    <ArrowUpRight size={24} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className={styles.imageReveal}>
            <Image 
              ref={imgRef}
              src={activeImg}
              alt="Category Preview"
              fill
              className={styles.bgImage}
            />
            <div className={styles.imageOverlay}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
