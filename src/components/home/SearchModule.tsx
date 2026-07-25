"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, ChevronDown } from 'lucide-react';
import styles from './SearchModule.module.css';

const TABS = ['BUY', 'LAND', 'INVEST'];

const LOCATIONS = ['Rajahmundry', 'Kolamuru', 'Divancheruvu', 'Airport Road', 'Nidadavolu'];
const TYPES = ['Individual House', 'Villa', 'Plot', 'Commercial', 'Agricultural Land', 'Plantation'];
const BUDGETS = ['Under ₹30L', '₹30L - ₹50L', '₹50L - ₹1Cr', 'Above ₹1Cr'];

export function SearchModule() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(TABS[0]);
  
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [budget, setBudget] = useState('');

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (activeTab === 'LAND') params.append('type', 'land');
    if (activeTab === 'INVEST') params.append('type', 'commercial');
    if (location) params.append('location', location);
    if (type) params.append('propertyType', type);
    
    router.push(`/properties?${params.toString()}`);
  };

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const selectOption = (name: string, value: string) => {
    if (name === 'location') setLocation(value);
    if (name === 'type') setType(value);
    if (name === 'budget') setBudget(value);
    setActiveDropdown(null);
  };

  return (
    <div className={styles.searchModule}>
      <div className={styles.tabs}>
        {TABS.map(tab => (
          <button 
            key={tab}
            className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
            onClick={() => setActiveTab(tab)}
            type="button"
          >
            {tab}
          </button>
        ))}
      </div>
      
      <form className={styles.form} onSubmit={handleSearch}>
        <div className={styles.fields}>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Location</label>
            <div className={styles.customSelect}>
              <button 
                type="button" 
                className={styles.selectBtn} 
                onClick={() => toggleDropdown('location')}
              >
                {location || 'Select area'} <ChevronDown size={16} />
              </button>
              
              {activeDropdown === 'location' && (
                <div className={styles.dropdown}>
                  {LOCATIONS.map(loc => (
                    <div key={loc} className={styles.option} onClick={() => selectOption('location', loc)}>
                      {loc}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          <div className={styles.divider}></div>
          
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Property Type</label>
            <div className={styles.customSelect}>
              <button 
                type="button" 
                className={styles.selectBtn} 
                onClick={() => toggleDropdown('type')}
              >
                {type || 'Select type'} <ChevronDown size={16} />
              </button>
              
              {activeDropdown === 'type' && (
                <div className={styles.dropdown}>
                  {TYPES.map(t => (
                    <div key={t} className={styles.option} onClick={() => selectOption('type', t)}>
                      {t}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className={styles.divider}></div>
          
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Budget</label>
            <div className={styles.customSelect}>
              <button 
                type="button" 
                className={styles.selectBtn} 
                onClick={() => toggleDropdown('budget')}
              >
                {budget || 'Select range'} <ChevronDown size={16} />
              </button>
              
              {activeDropdown === 'budget' && (
                <div className={styles.dropdown}>
                  {BUDGETS.map(b => (
                    <div key={b} className={styles.option} onClick={() => selectOption('budget', b)}>
                      {b}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        
        <button type="submit" className={styles.submitBtn}>
          Search Properties <ArrowRight size={18} />
        </button>
      </form>
    </div>
  );
}
