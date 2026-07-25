"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import { CheckCircle, MapPin, CheckSquare, X } from 'lucide-react';
import { Property } from '@/data/properties';
import styles from './PropertyDetailClient.module.css';

interface PropertyDetailClientProps {
  property: Property;
}

export function PropertyDetailClient({ property }: PropertyDetailClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Hero reveal
      tl.fromTo(imageRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' }
      )
      .fromTo(`.${styles.metaReveal}`,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
        "-=0.6"
      );

      // Parallax
      gsap.to(imageRef.current, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
      
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const whatsappMessage = encodeURIComponent(
    `Hi MGR Real Estate,\n\nI'm interested in the ${property.title} in ${property.location} listed at ${property.price}.\n\nProperty ID: ${property.id}\n\nI'd like to know more / arrange a site visit.`
  );

  return (
    <div className={styles.wrapper} ref={containerRef}>
      {/* Hero Gallery */}
      <div className={styles.hero} ref={heroRef}>
        <div className={styles.mainImageWrapper}>
          <Image 
            ref={imageRef}
            src={property.images[0]} 
            alt={property.title}
            fill
            className={styles.mainImage}
            priority
          />
        </div>
      </div>

      <div className={`container ${styles.layout}`}>
        <div className={styles.mainContent} ref={contentRef}>
          <div className={styles.header}>
            <div className={`${styles.statusBadge} ${styles.metaReveal}`}>{property.status}</div>
            <h1 className={`${styles.title} ${styles.metaReveal}`}>{property.title}</h1>
            <div className={`${styles.location} ${styles.metaReveal}`}>
              <MapPin size={18} /> {property.location}{property.district ? `, ${property.district}` : ''}
            </div>
            <div className={`${styles.price} ${styles.metaReveal}`}>
              {property.price} {property.negotiable && <span className={styles.negotiable}>(Negotiable)</span>}
            </div>
          </div>

          <div className={styles.divider}></div>

          {/* Quick Facts */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Overview</h3>
            <div className={styles.quickFacts}>
              {property.bedrooms && (
                <div className={styles.fact}>
                  <span className={styles.factLabel}>Bedrooms</span>
                  <span className={styles.factValue}>{property.bedrooms} BHK</span>
                </div>
              )}
              {property.area && (
                <div className={styles.fact}>
                  <span className={styles.factLabel}>Area</span>
                  <span className={styles.factValue}>{property.area} {property.areaUnit}</span>
                </div>
              )}
              {property.acreage && (
                <div className={styles.fact}>
                  <span className={styles.factLabel}>Acreage</span>
                  <span className={styles.factValue}>{property.acreage}</span>
                </div>
              )}
              {property.facing && (
                <div className={styles.fact}>
                  <span className={styles.factLabel}>Facing</span>
                  <span className={styles.factValue}>{property.facing}</span>
                </div>
              )}
              {property.approval && (
                <div className={styles.fact}>
                  <span className={styles.factLabel}>Approval</span>
                  <span className={styles.factValue}>{property.approval}</span>
                </div>
              )}
              {property.plantationType && (
                <div className={styles.fact}>
                  <span className={styles.factLabel}>Plantation</span>
                  <span className={styles.factValue}>{property.plantationType}</span>
                </div>
              )}
            </div>
          </div>

          <div className={styles.divider}></div>

          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Description</h3>
            <p className={styles.description}>{property.description}</p>
          </div>

          {property.features.length > 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Features</h3>
              <ul className={styles.list}>
                {property.features.map((feature, i) => (
                  <li key={i}><CheckCircle size={16} className={styles.listIcon} /> {feature}</li>
                ))}
              </ul>
            </div>
          )}

          {property.amenities.length > 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Amenities</h3>
              <ul className={styles.list}>
                {property.amenities.map((amenity, i) => (
                  <li key={i}><CheckSquare size={16} className={styles.listIcon} /> {amenity}</li>
                ))}
              </ul>
            </div>
          )}
          
          {property.nearbyLandmarks.length > 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Nearby Landmarks</h3>
              <ul className={styles.list}>
                {property.nearbyLandmarks.map((landmark, i) => (
                  <li key={i}><MapPin size={16} className={styles.listIcon} /> {landmark}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sticky Panel Desktop */}
        <div className={styles.sidebar}>
          <div className={styles.stickyPanel}>
            <div className={styles.panelPrice}>{property.price}</div>
            <p className={styles.panelText}>Interested in this property?</p>
            
            <div className={styles.panelActions}>
              <a href="tel:+919989772009" className={`${styles.btn} ${styles.btnOutline}`}>CALL NOW</a>
              <a href={`https://wa.me/919989772009?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnWhatsapp}`}>WHATSAPP</a>
              <button onClick={() => setModalOpen(true)} className={`${styles.btn} ${styles.btnPrimary}`}>BOOK SITE VISIT</button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bar */}
      <div className={styles.mobileStickyBar}>
        <a href="tel:+919989772009" className={styles.mobileBtn}>CALL</a>
        <a href={`https://wa.me/919989772009?text=${whatsappMessage}`} className={`${styles.mobileBtn} ${styles.mobileBtnWhatsapp}`}>WHATSAPP</a>
        <button onClick={() => setModalOpen(true)} className={`${styles.mobileBtn} ${styles.mobileBtnPrimary}`}>SITE VISIT</button>
      </div>

      {/* Modal */}
      {modalOpen && (
        <SiteVisitModal 
          property={property} 
          onClose={() => setModalOpen(false)} 
        />
      )}
    </div>
  );
}

// Simple Modal Component
function SiteVisitModal({ property, onClose }: { property: Property, onClose: () => void }) {
  const modalRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(bgRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo(modalRef.current, 
      { y: 30, scale: 0.98, opacity: 0 }, 
      { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out' }
    );
  }, []);

  const close = () => {
    gsap.to(bgRef.current, { opacity: 0, duration: 0.3 });
    gsap.to(modalRef.current, { 
      y: 30, scale: 0.98, opacity: 0, duration: 0.3, 
      onComplete: onClose 
    });
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBg} ref={bgRef} onClick={close}></div>
      <div className={styles.modalContent} ref={modalRef}>
        <button className={styles.modalClose} onClick={close}><X size={24} /></button>
        <h3 className={styles.modalTitle}>Book a Site Visit</h3>
        <p className={styles.modalSubtitle}>For: {property.title} ({property.id})</p>
        
        <form className={styles.modalForm} onSubmit={(e) => { e.preventDefault(); close(); }}>
          <div className={styles.formGroup}>
            <label>Name</label>
            <input type="text" required />
          </div>
          <div className={styles.formGroup}>
            <label>Phone</label>
            <input type="tel" required />
          </div>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Preferred Date</label>
              <input type="date" required />
            </div>
            <div className={styles.formGroup}>
              <label>Preferred Time</label>
              <input type="time" />
            </div>
          </div>
          <div className={styles.formGroup}>
            <label>Message (Optional)</label>
            <textarea rows={3}></textarea>
          </div>
          <button type="submit" className={`${styles.btn} ${styles.btnPrimary} ${styles.w100}`}>
            Confirm Request
          </button>
        </form>
      </div>
    </div>
  );
}
