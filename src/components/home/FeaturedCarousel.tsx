"use client";

import { useEffect, useRef } from 'react';
import { Property } from '@/data/properties';
import { PropertyCard } from '@/components/PropertyCard';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import styles from './FeaturedCarousel.module.css';

interface FeaturedCarouselProps {
  properties: Property[];
}

export function FeaturedCarousel({ properties }: FeaturedCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      });

      // Heading reveal
      const heading = headerRef.current?.querySelector('h2');
      const p = headerRef.current?.querySelector('p');
      
      if (heading && p) {
        tl.fromTo(heading, 
          { clipPath: 'inset(100% 0 0 0)', y: 20 },
          { clipPath: 'inset(0% 0 0 0)', y: 0, duration: 0.8, ease: 'power3.out' }
        )
        .fromTo(p,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.4"
        );
      }

      // Cards stagger
      const cards = cardsRef.current?.querySelectorAll(`.${styles.cardWrapper}`);
      if (cards) {
        tl.fromTo(cards,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' },
          "-=0.6"
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-padding" ref={containerRef}>
      <div className="container">
        <div className={styles.header} ref={headerRef}>
          <div className={styles.headingMask}>
            <h2 className={styles.title}>
              Properties worth<br />
              <span className="expressive">a closer look.</span>
            </h2>
          </div>
          <p className={styles.subtitle}>
            Selected homes, land and investment opportunities currently available through MGR.
          </p>
        </div>

        <div className={styles.carouselContainer} data-cursor="DRAG">
          <div className={`${styles.carousel} no-scrollbar`} ref={cardsRef}>
            {properties.map((property) => (
              <div key={property.id} className={styles.cardWrapper}>
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
