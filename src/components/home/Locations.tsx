"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './Locations.module.css';

const LOCATIONS = [
  { id: 'rajahmundry', name: 'Rajahmundry', properties: 45, image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' },
  { id: 'kolamuru', name: 'Kolamuru', properties: 12, image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' },
  { id: 'divancheruvu', name: 'Divancheruvu', properties: 28, image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' },
  { id: 'airport-road', name: 'Airport Road', properties: 18, image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' },
  { id: 'nidadavolu', name: 'Nidadavolu', properties: 34, image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' }
];

export function Locations() {
  const [activeLoc, setActiveLoc] = useState(LOCATIONS[0]);

  return (
    <section className="section-padding">
      <div className="container">
        <h2 className={styles.sectionTitle}>
          Explore around<br />
          <span className="expressive">Rajahmundry.</span>
        </h2>
        
        <div className={styles.layout}>
          <div className={styles.locationsList}>
            {LOCATIONS.map((loc) => (
              <div 
                key={loc.id}
                className={`${styles.locationItem} ${activeLoc.id === loc.id ? styles.active : ''}`}
                onMouseEnter={() => setActiveLoc(loc)}
              >
                <Link href={`/properties?location=${loc.name}`} className={styles.locationLink}>
                  <h3 className={styles.locationName}>{loc.name}</h3>
                  <div className={styles.locationMeta}>
                    <span>{loc.properties} Properties</span>
                    <ArrowRight size={20} className={styles.arrow} />
                  </div>
                </Link>
                
                {/* Mobile Image */}
                <div className={styles.mobileImage}>
                  <Image src={loc.image} alt={loc.name} fill className={styles.img} />
                </div>
              </div>
            ))}
          </div>
          
          <div className={styles.imageViewport}>
            <Image 
              src={activeLoc.image} 
              alt={activeLoc.name} 
              fill 
              className={styles.desktopImage} 
            />
            <div className={styles.imageOverlay}>
              <h4 className={styles.overlayName}>{activeLoc.name}</h4>
              <Link href={`/properties?location=${activeLoc.name}`} className={styles.overlayBtn}>
                Explore Area
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
