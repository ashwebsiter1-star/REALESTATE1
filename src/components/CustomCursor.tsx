"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorTextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // We use GSAP quickTo for performance
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.3, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.3, ease: "power3" });

    const moveCursor = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);

    // Contextual cursor logic
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      const hoverCursorText = target.closest('[data-cursor]')?.getAttribute('data-cursor');
      
      if (hoverCursorText) {
        if (cursorTextRef.current) cursorTextRef.current.innerText = hoverCursorText;
        gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.5)" });
      } else {
        gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.3 });
      }
    };

    window.addEventListener("mouseover", handleMouseOver);
    
    // Hide when leaving window
    const handleMouseLeave = () => {
      gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.3 });
    };
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor">
      <span ref={cursorTextRef}></span>
    </div>
  );
}
