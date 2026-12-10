'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';

const profileUrl = 'https://www.youtube.com/watch?v=GRPvaVCinvk';

export function ProfileFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const preference = useRef<boolean | undefined>(undefined);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const media = video.current!;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    function sync() {
      if (!visible || document.hidden || !(preference.current ?? !motion.matches)) {
        media.pause();
        return;
      }
      void media.play().catch(() => {});
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= (visible ? .15 : .45);
      sync();
    }, { threshold: [.15, .45] });
    observer.observe(media);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      media.pause();
    };
  }, []);

  function togglePlayback() {
    const media = video.current;
    if (!media) return;
    preference.current = media.paused;
    if (media.paused) void media.play().catch(() => {});
    else media.pause();
  }

  return (
    <figure className="field-film" id="video-profil" aria-labelledby="film-heading">
      <video
        ref={video}
        src="/aerasea-di-lapangan.mp4"
        poster="/tambak-barru.webp"
        preload="none"
        muted
        loop
        playsInline
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <figcaption className="wrap field-film-caption">
        <h2 id="film-heading">Aquanotes di lapangan.</h2>
        {failed ? (
          <a className="film-control" href={profileUrl} target="_blank" rel="noreferrer" aria-label="Buka video profil Aquanotes"><ArrowUpRight size={21} aria-hidden="true" /></a>
        ) : (
          <button className="film-control" type="button" onClick={togglePlayback} aria-label={playing ? 'Jeda video lapangan' : 'Putar video lapangan'}>
            {playing ? <Pause size={21} aria-hidden="true" /> : <Play size={21} aria-hidden="true" />}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
