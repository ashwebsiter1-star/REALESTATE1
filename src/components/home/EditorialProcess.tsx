"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import styles from './EditorialProcess.module.css';

const STEPS = [
  { id: '01', title: 'Discover', text: 'Browse our curated selection of properties that match your specific lifestyle and investment goals.' },
  { id: '02', title: 'Shortlist', text: 'Filter out the noise. We help you narrow down options based on location, budget, and future potential.' },
  { id: '03', title: 'Understand', text: 'Get transparent details about pricing, approvals, neighborhood developments, and exact property conditions.' },
  { id: '04', title: 'Visit', text: 'Experience the property in person. We arrange and guide direct site visits with complete local context.' },
  { id: '05', title: 'Decide', text: 'Make your move with confidence, backed by our clear documentation and negotiation support.' },
];

const IMAGES = [
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
];

export function EditorialProcess() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // Only pin on desktop
    if (window.innerWidth < 992) return;

    const ctx = gsap.context(() => {
      // Pin the left side image container
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top+=90', // Offset for navbar
        end: 'bottom bottom',
        pin: leftRef.current,
        pinSpacing: false,
      });

      // Highlight steps as they scroll in
      const stepElements = gsap.utils.toArray(`.${styles.step}`) as HTMLElement[];
      
      stepElements.forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top center',
          end: 'bottom center',
          onToggle: (self) => {
            if (self.isActive) {
              setActiveIndex(i);
              gsap.to(step, { opacity: 1, x: 20, duration: 0.4 });
            } else {
              gsap.to(step, { opacity: 0.4, x: 0, duration: 0.4 });
            }
          }
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className={`section-dark section-padding ${styles.section}`} ref={containerRef}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.left} ref={leftRef}>
          <div className={styles.imageWrapper}>
            {IMAGES.map((img, idx) => (
              <Image 
                key={idx}
                src={img}
                alt="Process"
                fill
                className={`${styles.image} ${idx === activeIndex ? styles.activeImage : ''}`}
                style={{ zIndex: idx === activeIndex ? 2 : 1 }}
              />
            ))}
          </div>
        </div>
        
        <div className={styles.right} ref={rightRef}>
          <h2 className={styles.title}>
            From first search<br />
            <span className="expressive">to site visit.</span>
          </h2>
          <p className={styles.subtitle}>
            How MGR assists buyers and investors through the entire real estate journey.
          </p>
          
          <div className={styles.steps}>
            {STEPS.map((step, idx) => (
              <div key={step.id} className={`${styles.step} ${idx === 0 ? styles.activeStep : ''}`}>
                <div className={styles.stepHeader}>
                  <span className={styles.stepId}>{step.id}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                </div>
                <p className={styles.stepText}>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
