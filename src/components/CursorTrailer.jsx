import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CursorTrailer() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hoveredType, setHoveredType] = useState(null); // 'link' | 'btn' | 'project' | null
  
  const [isTouchDevice] = useState(() => {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  });

  useEffect(() => {
    if (isTouchDevice) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Use GSAP quickTo for smooth performance
    const xToDot = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3.out" });
    const yToDot = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3.out" });

    const xToRing = gsap.quickTo(ring, "x", { duration: 0.4, ease: "power3.out" });
    const yToRing = gsap.quickTo(ring, "y", { duration: 0.4, ease: "power3.out" });

    const handleMouseMove = (e) => {
      const { clientX: x, clientY: y } = e;
      // Adjust offsets based on element size (dot is 8px, ring is 40px)
      xToDot(x - 4);
      yToDot(y - 4);
      xToRing(x - 20);
      yToRing(y - 20);
    };

    const handleMouseOver = (e) => {
      // Find closest interactive targets
      const target = e.target;
      const clickable = target.closest('a, button, .project-filter-btn, .case-study-card, .logo-box');
      
      if (clickable) {
        if (clickable.tagName === 'A' || clickable.classList.contains('logo-box')) {
          setHoveredType('link');
        } else if (clickable.classList.contains('case-study-card')) {
          setHoveredType('project');
        } else {
          setHoveredType('btn');
        }
      } else {
        setHoveredType(null);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    // Hide default cursor
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.body.style.cursor = 'auto';
    };
  }, [isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <>
      <div 
        ref={dotRef} 
        className={`cursor-dot ${hoveredType ? `hover-${hoveredType}` : ''}`} 
      />
      <div 
        ref={ringRef} 
        className={`cursor-ring ${hoveredType ? `hover-${hoveredType}` : ''}`}
      >
        {hoveredType === 'project' && <span className="cursor-label">VIEW</span>}
      </div>
    </>
  );
}
