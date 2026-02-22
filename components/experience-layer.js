'use client';

import { useEffect, useState } from 'react';

export function ExperienceLayer() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onPointer = (event) => {
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? window.scrollY / max : 0;
      document.documentElement.style.setProperty('--scroll-progress', value.toFixed(4));
    };

    const hour = new Date().getHours();
    const phase = hour < 11 ? 'morning' : hour < 17 ? 'noon' : 'evening';
    document.documentElement.setAttribute('data-phase', phase);

    const timer = window.setTimeout(() => setLoaded(true), 650);

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <div className="grain-layer" />
      <div className="cursor-spotlight" />
      <div className={loaded ? 'load-curtain loaded' : 'load-curtain'}>
        <p>Curated Kitisuru</p>
      </div>
      <div className="scroll-line">
        <div />
      </div>
    </>
  );
}
