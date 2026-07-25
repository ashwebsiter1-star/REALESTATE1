"use client";

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import { Property } from '@/data/properties';
import { SearchModule } from './SearchModule';
import styles from './Hero.module.css';

interface HeroProps {
  featuredProperty: Property;
}

export function Hero({ featuredProperty }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 07 — GLOBAL PAGE ENTRY
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Image reveal
      tl.fromTo(imageWrapperRef.current,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'expo.inOut' }
      )
      .fromTo(imageRef.current,
        { scale: 1.1 },
        { scale: 1, duration: 1.5 },
        "-=1.2"
      );

      // Content reveal
      const elements = contentRef.current?.children;
      if (elements) {
        tl.fromTo(elements,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          "-=0.8"
        );
      }

      // Search module rise
      tl.fromTo(searchRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.6"
      );

      // 10 — HERO IMAGE KINETICS
      // Subtle scale and parallax on scroll
      gsap.to(imageRef.current, {
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
      
      gsap.to(contentRef.current, {
        y: -50,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.hero} ref={containerRef}>
      <div className={styles.layout}>
        <div className={styles.content} ref={contentRef}>
          <div className={styles.eyebrow}>PROPERTY IN RAJAHMUNDRY</div>
          <h1 className={styles.title}>
            Find your place<br />
            <span className="expressive">in Rajahmundry.</span>
          </h1>
          <p className={styles.description}>
            Discover curated homes, land and investment opportunities across Rajahmundry and the Godavari region.
          </p>
        </div>
        
        <div className={styles.imageArea} ref={imageWrapperRef}>
          <Image 
            ref={imageRef}
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
            alt="Modern Property in Rajahmundry"
            fill
            priority
            className={styles.image}
          />
          
          {/* Floating property preview */}
          {featuredProperty && (
            <div className={styles.floatingPreview} data-cursor="VIEW">
              <div className={styles.previewTag}>FEATURED</div>
              <h3 className={styles.previewTitle}>{featuredProperty.title}</h3>
              <p className={styles.previewLocation}>{featuredProperty.location}</p>
              <Link href={`/property/${featuredProperty.slug}`} className={styles.previewLink}>
                View Property <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </div>
      
      <div className={styles.searchWrapper} ref={searchRef}>
        <SearchModule />
      </div>
    </section>
  );
}
