'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Cable, Menu, Play, X } from 'lucide-react';
import { contactWhatsApp } from './contact';

const links = [
  ['Produk', '#produk'], ['Cara kerja', '#cara-kerja'], ['Paket', '#paket'],
  ['Lapangan', '#lapangan'], ['Tentang', '#tentang'], ['Kontak', '#kontak'],
];

export function SiteNavigation() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header" onKeyDown={event => {
      if (open && event.key === 'Escape') {
        setOpen(false);
        menu.current?.focus();
      }
    }}>
      <div className="wrap nav-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <img src="/aerasealogo.png" alt="Aerasea" width="109" height="41" />
          <span>PT Media Teknologi Celebes</span>
        </a>
        <button ref={menu} type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Tutup menu' : 'Buka menu'} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-nav" className={open ? 'nav-links open' : 'nav-links'} aria-label="Navigasi utama">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <a href="#konsultasi" className="button primary nav-cta">Konsultasi <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </header>
  );
}

const questions = [
  { title: 'Apa jenis budidaya Anda?', options: ['Udang / hatchery', 'Ikan air tawar', 'Budidaya lainnya'] },
  { title: 'Seberapa sering Anda memantau air?', options: ['Cek berkala', 'Pemantauan 24/7', 'Belum yakin'] },
  { title: 'Bagaimana Anda ingin memulai?', options: ['Beli perangkat', 'Sewa perangkat', 'Kemitraan / pilot project'] },
];

export function Consultation() {
  const [answers, setAnswers] = useState<string[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const question = questions[answers.length];

  useEffect(() => {
    if (moved.current && title.current) {
      title.current.focus({ preventScroll: true });
      title.current.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }, [answers]);

  function update(next: string[]) {
    moved.current = true;
    setAnswers(next);
  }

  const mode = answers[1] === 'Cek berkala' ? 'Aquanotes SPOT' : answers[1] === 'Pemantauan 24/7' ? 'Aquanotes Continuous' : '';
  const message = [
    'Halo Aerasea, saya ingin berkonsultasi tentang Aquanotes.',
    `Jenis budidaya: ${answers[0]}`,
    `Kebutuhan pemantauan: ${answers[1]}`,
    `Skema: ${answers[2]}`,
    `Rekomendasi awal: ${mode || 'Tentukan mode bersama tim'}`,
  ].join('\n');

  return (
    <div className="consultation">
      <p role="status">{question ? `Langkah ${answers.length + 1} dari ${questions.length}` : 'Rekomendasi awal'}</p>
      <h3 ref={title} tabIndex={-1}>{question ? question.title : mode ? `${mode} · ${answers[2]}` : 'Tentukan mode bersama tim Aerasea'}</h3>
      {question ? (
        <>
          <div className="consult-options">
            {question.options.map(option => (
              <button type="button" key={option} onClick={() => update([...answers, option])}>{option}<ArrowRight size={16} aria-hidden="true" /></button>
            ))}
          </div>
          {answers.length > 0 && <button className="back" type="button" onClick={() => update(answers.slice(0, -1))}><ArrowLeft size={16} aria-hidden="true" /> Kembali</button>}
        </>
      ) : (
        <div className="consult-result">
          <p>Tim Aerasea akan mengonfirmasi konfigurasi dan harga untuk skema {answers[2].toLowerCase()}.</p>
          <div className="actions">
            <a className="button primary" href={contactWhatsApp(message)} target="_blank" rel="noreferrer">Lanjut ke WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>
            <button className="back" type="button" onClick={() => update([])}>Mulai ulang</button>
          </div>
        </div>
      )}
    </div>
  );
}

const spotViews = [
  { label: 'Perangkat', image: '/aquanotes-spot.webp', alt: 'Tampilan depan perangkat genggam Aquanotes SPOT', detail: 'Perangkat genggam untuk pengukuran berkala antar kolam.' },
  { label: 'Probe & kabel', image: '/aquanotes-probes.webp', alt: 'Probe dan kabel sensor Aquanotes', detail: 'Probe dipilih sesuai parameter yang ingin diukur.' },
];

export function SpotDetails() {
  const [selected, setSelected] = useState(0);
  const view = spotViews[selected];

  return (
    <div className="spot-preview">
      <figure className="product-stage spot">
        <img className="spot-image" key={view.image} src={view.image} alt={view.alt} loading="lazy" />
        <figcaption className="spot-caption" aria-live="polite">{view.detail}</figcaption>
      </figure>
      <div className="spot-options" role="group" aria-label="Detail Aquanotes SPOT">
        {spotViews.map(({ label }, index) => (
          <button type="button" key={label} aria-pressed={selected === index} onClick={() => setSelected(index)}>
            {index === 1 && <Cable size={17} aria-hidden="true" />}
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

const profileVideo = 'https://www.youtube.com/watch?v=GRPvaVCinvk';

export function ProfileFilm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <>
      <div className="film-banner">
        <img className="scroll-image" src="/tambak-barru.webp" alt="" width="1280" height="720" loading="lazy" />
        <div className="film-copy">
          <h3>Video profil Aquanotes</h3>
          <button className="button film-play" type="button" aria-haspopup="dialog" onClick={() => {
            dialog.current?.showModal();
            setPlaying(true);
          }}><Play size={17} aria-hidden="true" /> Putar video profil</button>
        </div>
      </div>
      <dialog className="film-dialog" ref={dialog} aria-labelledby="film-heading" onClose={() => setPlaying(false)}>
        <header>
          <h3 id="film-heading">Video profil Aquanotes</h3>
          <button type="button" className="menu-button film-close" aria-label="Tutup video" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        </header>
        {playing && <iframe title="Video profil Aquanotes di YouTube" src="https://www.youtube-nocookie.com/embed/GRPvaVCinvk?autoplay=1&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />}
        <a className="text-link film-external" href={profileVideo} target="_blank" rel="noreferrer">Buka di YouTube <ArrowUpRight size={17} aria-hidden="true" /></a>
      </dialog>
    </>
  );
}
