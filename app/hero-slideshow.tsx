'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const photos = [
  { src: '/pemasangan-aquanotes3.webp', caption: 'Pemasangan Aquanotes', alt: 'Tim Aerasea memasang perangkat di tepi kolam', width: 1280, height: 720 },
  { src: '/instalasi-kolam-penetasan5.webp', caption: 'Penyiapan kolam di lapangan', alt: 'Pembudidaya menyiapkan peralatan di sisi kolam', width: 1152, height: 768 },
  { src: '/tambak-barru.webp', caption: 'Tambak di Barru', alt: 'Aerator beroperasi di permukaan tambak Barru', width: 1280, height: 720 },
];

export function HeroSlideshow() {
  const carousel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [choice, setChoice] = useState<boolean>();
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const rotationEnabled = choice ?? !reduced;
  const rotating = rotationEnabled && visible && tabVisible && !hovered;

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function updateMotion() {
      setReduced(motion.matches);
      if (motion.matches) setChoice(undefined);
    }
    function updateTab() {
      setTabVisible(!document.hidden);
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= .2), { threshold: .2 });
    if (carousel.current) observer.observe(carousel.current);
    updateMotion();
    updateTab();
    motion.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateTab);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateTab);
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const interval = window.setInterval(() => setActive(index => (index + 1) % photos.length), 6500);
    return () => window.clearInterval(interval);
  }, [rotating]);

  function move(direction: number) {
    setChoice(false);
    setActive(index => (index + direction + photos.length) % photos.length);
  }

  return (
    <div
      ref={carousel}
      className="hero-slideshow"
      role="group"
      aria-roledescription="karusel"
      aria-label="Foto Aquanotes di lapangan"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={event => { if (event.target.matches(':focus-visible')) setChoice(false); }}
    >
      <div className="hero-slides">
        {photos.map(({ src, alt, width, height }, index) => (
          <img key={src} src={src} alt={alt} width={width} height={height} aria-hidden={index !== active} data-active={index === active} fetchPriority={index === 0 ? 'high' : 'low'} />
        ))}
      </div>
      <div className="hero-photo-bar">
        <div className="hero-photo-caption" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
          {photos[active].caption}<span className="visually-hidden">, foto {active + 1} dari {photos.length}</span>
        </div>
        <div className="hero-photo-controls">
          <button type="button" onClick={() => setChoice(!rotationEnabled)} aria-label={rotationEnabled ? 'Jeda pergantian foto' : 'Putar pergantian foto'}>
            {rotationEnabled ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => move(-1)} aria-label="Foto sebelumnya"><ChevronLeft size={20} aria-hidden="true" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Foto berikutnya"><ChevronRight size={20} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  );
}
