import React, { useEffect, useRef } from 'react';

/** Firul ember de sus: cât din pagină ai citit. */
export const ScrollProgress: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const picteaza = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const cere = () => {
      if (!raf) raf = requestAnimationFrame(picteaza);
    };
    picteaza();
    window.addEventListener('scroll', cere, { passive: true });
    window.addEventListener('resize', cere);
    return () => {
      window.removeEventListener('scroll', cere);
      window.removeEventListener('resize', cere);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
};
