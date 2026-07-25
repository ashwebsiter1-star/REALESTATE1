"use client";

import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePathname } from 'next/navigation';

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Smooth scrolling configuration or other global setups could go here
    
    // Refresh ScrollTrigger on route changes to recalculate positions
    ScrollTrigger.refresh();
    
    requestAnimationFrame(() => setMounted(true));
  }, [pathname]);

  return (
    <div className={`app-wrapper ${mounted ? 'mounted' : ''}`}>
      {children}
    </div>
  );
}
