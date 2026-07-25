"use client";

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { Property } from '@/data/properties';
import { PropertyCard } from '@/components/PropertyCard';
import styles from './PropertiesClient.module.css';

// We register Flip
if (typeof window !== "undefined") {
  gsap.registerPlugin(Flip);
}

interface PropertiesClientProps {
  initialProperties: Property[];
}

function PropertiesFilter({ initialProperties }: PropertiesClientProps) {
  const searchParams = useSearchParams();
  const [properties, setProperties] = useState(initialProperties);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Filters
  const [typeFilter, setTypeFilter] = useState(searchParams.get('type') || 'All');
  const [locFilter, setLocFilter] = useState(searchParams.get('location') || 'All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sort, setSort] = useState('Newest');

  useEffect(() => {
    // Initial read from URL
    const type = searchParams.get('type');
    const loc = searchParams.get('location');
    
    requestAnimationFrame(() => {
      if (type) {
        if (type === 'home') setTypeFilter('Individual House');
        else if (type === 'land') setTypeFilter('Agricultural Land');
        else if (type === 'commercial') setTypeFilter('Commercial');
        else if (type === 'invest') setTypeFilter('Commercial'); // map as needed
        else setTypeFilter(type);
      }
      if (loc) setLocFilter(loc);
    });
  }, [searchParams]);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Capture state for Flip
    const state = Flip.getState(`.${styles.propertyCard}`);
    
    // Filter logic
    let filtered = [...initialProperties];
    
    if (typeFilter !== 'All') {
      filtered = filtered.filter(p => p.propertyType === typeFilter || (typeFilter === 'Villa' && p.propertyType === 'Villa'));
    }
    if (locFilter !== 'All') {
      filtered = filtered.filter(p => p.location.includes(locFilter) || p.district.includes(locFilter));
    }
    if (statusFilter !== 'All') {
      filtered = filtered.filter(p => p.status === statusFilter);
    }
    
    // Sort logic
    if (sort === 'Price Low → High') {
      filtered.sort((a, b) => a.priceValue - b.priceValue);
    } else if (sort === 'Price High → Low') {
      filtered.sort((a, b) => b.priceValue - a.priceValue);
    } else {
      // Newest
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    
    setProperties(filtered);
    
    // Animate using Flip after React has updated the DOM (need requestAnimationFrame or timeout)
    requestAnimationFrame(() => {
      if (containerRef.current) {
        Flip.from(state, {
          duration: 0.5,
          ease: 'power3.out',
          absolute: true,
          scale: true,
          stagger: 0.05,
          onEnter: elements => gsap.fromTo(elements, 
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.4 }
          ),
          onLeave: elements => gsap.to(elements, 
            { opacity: 0, scale: 0.9, duration: 0.4 }
          )
        });
      }
    });
  }, [typeFilter, locFilter, statusFilter, sort, initialProperties]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.hero}>
        <div className="container">
          <div className={styles.eyebrow}>PROPERTIES</div>
          <h1 className={styles.title}>
            Find something<br />
            <span className="expressive">worth visiting.</span>
          </h1>
        </div>
      </div>
      
      <div className="container">
        <div className={styles.filterBar}>
          <div className={styles.filters}>
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className={styles.select}>
              <option value="All">Property Type</option>
              <option value="Individual House">Individual House</option>
              <option value="Villa">Villa</option>
              <option value="Commercial">Commercial</option>
              <option value="Agricultural Land">Agricultural Land</option>
              <option value="Plantation">Plantation</option>
            </select>
            
            <select value={locFilter} onChange={e => setLocFilter(e.target.value)} className={styles.select}>
              <option value="All">Location</option>
              <option value="Rajahmundry">Rajahmundry</option>
              <option value="Airport Road">Airport Road</option>
              <option value="Divancheruvu">Divancheruvu</option>
              <option value="Kolamuru">Kolamuru</option>
              <option value="Nidadavole">Nidadavole / Nidadavolu</option>
            </select>
            
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className={styles.select}>
              <option value="All">Status</option>
              <option value="FOR SALE">For Sale</option>
              <option value="RENT">Rent</option>
            </select>
          </div>
          
          <div className={styles.sort}>
            <select value={sort} onChange={e => setSort(e.target.value)} className={styles.select}>
              <option value="Newest">Newest</option>
              <option value="Price Low → High">Price Low → High</option>
              <option value="Price High → Low">Price High → Low</option>
            </select>
          </div>
        </div>
        
        <div className={styles.grid} ref={containerRef}>
          {properties.length > 0 ? (
            properties.map(p => (
              <div key={p.id} className={styles.propertyCard}>
                <PropertyCard property={p} />
              </div>
            ))
          ) : (
            <div className={styles.empty}>
              <h3>No properties found</h3>
              <p>Try adjusting your filters.</p>
              <button onClick={() => {
                setTypeFilter('All');
                setLocFilter('All');
                setStatusFilter('All');
              }} className={styles.resetBtn}>Reset Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function PropertiesClient(props: PropertiesClientProps) {
  return (
    <Suspense fallback={<div style={{height: '100vh'}}></div>}>
      <PropertiesFilter {...props} />
    </Suspense>
  );
}
