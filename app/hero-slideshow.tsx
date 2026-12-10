'use client';

import { useEffect, useRef, useState } from 'react';

const photos = [
  { src: '/pemasangan-aquanotes3.webp', width: 1280, height: 720 },
  { src: '/instalasi-kolam-penetasan5.webp', width: 1152, height: 768 },
  { src: '/tambak-barru.webp', width: 1280, height: 720 },
];

export function HeroSlideshow() {
  const carousel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let interval: number | undefined;

    function syncRotation() {
      if (!visible || document.hidden || motion.matches) {
        window.clearInterval(interval);
        interval = undefined;
      } else if (interval === undefined) {
        interval = window.setInterval(() => setActive(index => (index + 1) % photos.length), 6500);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .2;
      syncRotation();
    }, { threshold: .2 });
    if (carousel.current) observer.observe(carousel.current);
    motion.addEventListener('change', syncRotation);
    document.addEventListener('visibilitychange', syncRotation);
    return () => {
      observer.disconnect();
      window.clearInterval(interval);
      motion.removeEventListener('change', syncRotation);
      document.removeEventListener('visibilitychange', syncRotation);
    };
  }, []);

  return (
    <div ref={carousel} className="hero-slideshow" aria-hidden="true">
      {photos.map(({ src, width, height }, index) => (
        <img key={src} src={src} alt="" width={width} height={height} data-active={index === active} fetchPriority={index === 0 ? 'high' : 'low'} />
      ))}
    </div>
  );
}
