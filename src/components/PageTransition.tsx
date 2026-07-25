"use client";

import { useRef, ReactNode, useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import styles from "./PageTransition.module.css";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 48 — PAGE TRANSITIONS
    // opacity 0 -> 1, y 15 -> 0 (approx 400-700ms)
    const ctx = gsap.context(() => {
      // Exit animation not easily handled with just Next.js App router without third-party libs like framer-motion, 
      // but we can animate the entrance reliably.
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
      );
      
      // Mask pass
      gsap.fromTo(
        overlayRef.current,
        { yPercent: 0 },
        { yPercent: -100, duration: 0.6, ease: "power3.inOut" }
      );
    });

    return () => ctx.revert();
  }, [pathname]);

  return (
    <>
      <div ref={overlayRef} className={styles.transitionOverlay}></div>
      <div ref={contentRef} className={styles.content}>
        {children}
      </div>
    </>
  );
}
