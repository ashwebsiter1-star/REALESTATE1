"use client";

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { Property } from '@/data/properties';
import styles from './PropertyCard.module.css';

interface PropertyCardProps {
  property: Property;
  className?: string;
}

export function PropertyCard({ property, className = '' }: PropertyCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Desktop hover interaction
    const handleMouseEnter = () => {
      gsap.to(card, { y: -6, duration: 0.4, ease: 'power2.out' });
      gsap.to(imageRef.current, { scale: 1.04, duration: 0.6, ease: 'power2.out' });
      gsap.to(arrowRef.current, { x: 5, duration: 0.3, ease: 'power2.out' });
      gsap.to(metaRef.current, { opacity: 1, duration: 0.3 });
    };

    const handleMouseLeave = () => {
      gsap.to(card, { y: 0, duration: 0.4, ease: 'power2.out' });
      gsap.to(imageRef.current, { scale: 1, duration: 0.6, ease: 'power2.out' });
      gsap.to(arrowRef.current, { x: 0, duration: 0.3, ease: 'power2.out' });
      gsap.to(metaRef.current, { opacity: 0.8, duration: 0.3 });
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <Link href={`/property/${property.slug}`} className={`${styles.card} ${className}`} ref={cardRef}>
      <div className={styles.imageContainer}>
        <div className={styles.statusBadge}>{property.status}</div>
        <Image 
          ref={imageRef}
          src={property.images[0]} 
          alt={property.title}
          fill
          className={styles.image}
        />
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>{property.title}</h3>
        <p className={styles.location}>{property.location}{property.district ? `, ${property.district}` : ''}</p>
        
        <div className={styles.price}>{property.price}</div>
        
        <div className={styles.metadata} ref={metaRef}>
          {property.bedrooms && <span>{property.bedrooms} BHK</span>}
          {property.area && <span>{property.area} {property.areaUnit}</span>}
          {property.acreage && <span>{property.acreage}</span>}
          {property.facing && <span>{property.facing}</span>}
        </div>
        
        <div className={styles.cta}>
          VIEW PROPERTY <ArrowRight ref={arrowRef} size={16} />
        </div>
      </div>
    </Link>
  );
}
