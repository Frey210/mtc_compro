import { Activity, ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Download, Droplets, FlaskConical, Radio, Smartphone, TestTubeDiagonal, Thermometer, Waves, Wind } from 'lucide-react';
import { SiteNavigation, Consultation } from './interactive';
import { ProfileFilm } from './profile-film';
import { HeroSlideshow } from './hero-slideshow';
import { contactWhatsApp } from './contact';

const modes = [
  {
    name: 'Aquanotes SPOT', purpose: 'Cek berkala, pindah antar kolam.',
    image: '/aquanotes-spot.webp', alt: 'Perangkat genggam Aquanotes SPOT',
    body: 'Perangkat portabel untuk pembudidaya multi-kolam dan survei lapangan.',
    points: ['Satu perangkat untuk beberapa kolam', 'Tag RFID untuk identitas kolam', 'Rekap pengukuran ke ponsel'],
    price: 'Rp9,5 juta', id: 'spot',
  },
  {
    name: 'Aquanotes Continuous', purpose: 'Pantau satu lokasi sepanjang hari.',
    image: '/aquanotes-continuous.webp', alt: 'Panel Aquanotes Continuous dengan kabinet dan jendela indikator',
    body: 'Pemantauan real-time 24/7 untuk hatchery, tambak intensif, dan sistem resirkulasi.',
    points: ['Sensor kelas industri', 'Dashboard dan analitik kualitas air', 'Pemantauan tanpa harus terus berada di lokasi'],
    price: 'Rp12 juta', id: 'continuous',
  },
];

const news = [
  {
    title: 'Aquanotes untuk pembenih udang di Barru', image: '/instalasi-kolam-penetasan.webp',
    summary: 'Tim Unhas memperkenalkan pemantauan kualitas air digital kepada pembenih udang skala rumah tangga di Barru.',
    href: 'https://kabarika.id/kabar-unhas/2025/10/09/transformasi-digital-akuakultur-dosen-unhas-hadirkan-teknologi-aquanotes-bagi-pembenih-udang-di-barru',
    source: 'Kabarika', date: '2025-10-09', published: '9 Okt 2025',
  },
  {
    title: 'Studi penerapan Aquanotes pada pembenihan rumah tangga', image: '/instalasi-kolam-penetasan5.webp',
    href: 'https://rumahjurnal.or.id/index.php/JUDISTIRA/article/view/1768',
    source: 'JDISTIRA', date: '2025', published: '2025',
  },
  {
    title: 'Tanah Bumbu disiapkan untuk uji lapangan Aquanotes', image: '/site-kalimantan-selatan.webp',
    href: 'https://trg.unhas.ac.id/shrimpfarming/2025/11/06/new-aquanotes-system-to-revolutionize-aquaculture-with-key-field-testing-in-tanah-bumbu',
    source: 'TRG Unhas', date: '2025-11-06', published: '6 Nov 2025',
  },
  {
    title: 'Unhas mengulas skema sewa Aquanotes di Kendari', image: '/aquanotes-spot.webp',
    href: 'https://trg.unhas.ac.id/shrimpfarming/2025/11/06/aquanotes-smart-system-pioneers-flexible-rental-model-to-boost-aquaculture-in-kendari/',
    source: 'TRG Unhas', date: '2025-11-06', published: '6 Nov 2025',
  },
  {
    title: 'Aerasea menerima pendanaan RIIM Startup 2025–2026', image: '/pameran-inovasi-brin.webp',
    href: 'https://ibt-stp.unhas.ac.id/2025/10/16/startup-direktorat-ibt-stp-unhas-raih-pendanaan-brin-x-lpdp-dalam-program-riim-startup-2025/3/',
    source: 'IBT-STP Unhas', date: '2025-10-16', published: '16 Okt 2025',
  },
  {
    title: 'SEARCA menyoroti Aquanotes untuk budidaya udang', image: '/aquaculture-ponds.webp',
    href: 'https://www.searca.org/innovator-triumphs',
    source: 'SEARCA',
  },
  {
    title: 'Dokumentasi Aquanotes di Coastal Edufarm Park, Jeneponto', image: '/pemasangan-aquanotes3.webp',
    href: 'https://www.youtube.com/shorts/RFZzI-gaK-Y',
    source: 'PT Media Teknologi Celebes · Video',
  },
  {
    title: 'Video profil Aquanotes', image: '/tambak-barru.webp',
    href: 'https://www.youtube.com/watch?v=GRPvaVCinvk',
    source: 'YouTube · Video',
  },
];
const [leadNews, ...otherNews] = news;

const address = 'Jl. Keindahan 1, BTP Blok AA No.19, Kec. Tamalanrea, Kota Makassar 90245';
const maps = 'https://www.google.com/maps/search/?api=1&query=Jl.+Keindahan+1,+BTP+Blok+AA+No.19,+Tamalanrea,+Makassar';
const email = 'ptmediateknologicelebes@gmail.com';
const waterParameters = [
  { label: 'pH', Icon: FlaskConical, description: 'Tingkat keasaman atau kebasaan air kolam.' },
  { label: 'Oksigen terlarut (DO)', Icon: Wind, description: 'Kadar oksigen di dalam air yang tersedia untuk ikan dan udang.' },
  { label: 'Suhu', Icon: Thermometer, description: 'Temperatur air yang memengaruhi aktivitas biota dan kelarutan oksigen.' },
  { label: 'Salinitas', Icon: Waves, description: 'Kadar garam terlarut di air kolam.' },
  { label: 'EC/TDS', Icon: Activity, description: 'Konduktivitas listrik (EC) dan total padatan terlarut (TDS) dalam air.' },
  { label: 'Amonia', Icon: TestTubeDiagonal, description: 'Kadar amonia yang dapat meningkat akibat sisa pakan dan limbah budidaya.' },
];

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Lewati ke konten</a>
      <SiteNavigation />
      <main id="main" tabIndex={-1}>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-stage">
            <div className="wrap hero-inner">
              <div className="hero-copy">
                <h1 id="hero-title">Pantau kualitas air.<br /><span>Kelola budidaya.</span></h1>
                <p>Aquanotes membantu pembudidaya mengukur kondisi air, melihat perubahan, dan menentukan tindakan di kolam.</p>
                <div className="actions">
                  <a className="button primary" href="#produk">Jelajahi Aquanotes <ArrowDown size={18} /></a>
                  <a className="button outline" href="#konsultasi">Konsultasi paket <ArrowUpRight size={18} /></a>
                </div>
                <div className="hero-context"><Droplets size={18} aria-hidden="true" /> Untuk budidaya air tawar dan payau</div>
              </div>
            </div>
            <HeroSlideshow />
          </div>
        </section>

        <section className="products-section" id="produk" aria-labelledby="products-heading">
          <div className="section wrap">
            <div className="section-header">
              <h2 id="products-heading">Dua cara memantau kualitas air.</h2>
              <p>Pilih pengukuran portabel untuk berpindah kolam atau pasang sistem untuk melihat perubahan kualitas air sepanjang hari.</p>
            </div>
            <div className="product-grid">
              {modes.map(mode => (
                <article className="product" id={mode.id} key={mode.id}>
                  <figure className="product-stage"><img src={mode.image} alt={mode.alt} loading="lazy" /></figure>
                  <div className="product-details">
                    <h3>{mode.name}</h3>
                    <p className="product-purpose">{mode.purpose}</p>
                    <p>{mode.body}</p>
                    <ul className="check-list">{mode.points.map(point => <li key={point}><Check size={16} aria-hidden="true" /> {point}</li>)}</ul>
                    {mode.id === 'spot' && (
                      <details className="product-probes">
                        <summary>Probe &amp; kabel <ChevronDown size={17} aria-hidden="true" /></summary>
                        <img src="/aquanotes-probes.webp" alt="Probe dan kabel sensor Aquanotes" loading="lazy" />
                        <p>Probe dipilih sesuai parameter yang ingin diukur.</p>
                      </details>
                    )}
                    <a className="button outline product-price" href="#paket">Lihat harga dan skema <ArrowRight size={17} aria-hidden="true" /></a>
                  </div>
                </article>
              ))}
            </div>
            <a className="button outline brochure" href="/brosur-aquanotes.pdf" download><Download size={18} aria-hidden="true" /> Unduh brosur Aquanotes (PDF)</a>
          </div>
        </section>

        <section className="water-section" id="parameter" aria-labelledby="parameter-heading">
          <div className="section wrap water-layout">
            <div className="water-intro">
              <h2 id="parameter-heading">Parameter kualitas air</h2>
              <p>Aquanotes mendukung enam parameter. Konfigurasi sensor disesuaikan dengan kebutuhan budidaya Anda.</p>
            </div>
            <dl className="water-parameters">
              {waterParameters.map(({ label, Icon, description }) => (
                <div key={label}>
                  <dt><Icon size={22} aria-hidden="true" />{label}</dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="workflow" id="cara-kerja">
          <div className="wrap workflow-inner">
            <div className="workflow-text">
              <h2>Dari sensor ke keputusan di kolam.</h2>
              <p>Sensor modular memungkinkan Anda memilih parameter sesuai kebutuhan budidaya.</p>
              <ol className="workflow-steps">
                <li><Droplets aria-hidden="true" /><div><h3>Ukur kondisi air</h3><p>Sensor mengukur parameter pada konfigurasi perangkat Anda.</p></div></li>
                <li><Smartphone aria-hidden="true" /><div><h3>Baca data di aplikasi</h3><p>Lihat rekap pengukuran SPOT atau tren pemantauan Continuous.</p></div></li>
                <li><Radio aria-hidden="true" /><div><h3>Tentukan tindakan</h3><p>Gunakan perubahan data untuk memutuskan kapan kolam perlu diperiksa.</p></div></li>
              </ol>
            </div>
            <figure className="app-preview">
              <img className="pond-backdrop scroll-image" src="/aquaculture-ponds.webp" alt="" width="1280" height="800" loading="lazy" />
              <div className="screens">
                <img src="/app2.webp" alt="Tampilan dashboard aplikasi Aquanotes" loading="lazy" width="945" height="2048" />
                <img src="/app1.webp" alt="Tampilan tren kualitas air di aplikasi Aquanotes" loading="lazy" width="945" height="2048" />
              </div>
              <figcaption>Tampilan aplikasi Aquanotes</figcaption>
            </figure>
          </div>
        </section>

        <section className="dashboard-section" id="dashboard" aria-labelledby="dashboard-heading">
          <div className="wrap dashboard-inner">
            <div>
              <h2 id="dashboard-heading">Dashboard Aquanotes.</h2>
              <p>Pantau perangkat dan kualitas air kolam dari dashboard web Aquanotes.</p>
            </div>
            <div className="actions">
              <a className="button primary" href="https://aquanotes.farlabs.my.id/login">Masuk ke dashboard <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="button outline" href="https://aquanotes.farlabs.my.id/register">Buat akun <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="section wrap" id="paket">
          <div className="section-header"><h2>Beli, sewa, atau bermitra.</h2><p>Harga indikatif dari brosur. Tim Aerasea mengonfirmasi harga sesuai konfigurasi sensor, lokasi, dan layanan.</p></div>
          <div className="plans">
            <article><h3>Beli perangkat</h3><p>Untuk penggunaan rutin sesuai jadwal budidaya Anda.</p><dl>{modes.map(mode => <div key={mode.id}><dt>{mode.name}</dt><dd>Mulai {mode.price}/unit</dd></div>)}</dl></article>
            <article><h3>Sewa perangkat</h3><p>Untuk kebutuhan sementara atau mencoba sistem di lokasi.</p><dl><div><dt>Harian</dt><dd>Mulai Rp350 ribu/hari</dd></div><div><dt>Mingguan</dt><dd>Mulai Rp1,25 juta/minggu</dd></div><div><dt>Bulanan</dt><dd>Mulai Rp4,5 juta/bulan</dd></div></dl></article>
            <article><h3>Kemitraan</h3><p>Untuk pilot project, program Grow Together, atau kebutuhan institusi dan industri.</p><p className="quote">Penawaran sesuai proyek</p></article>
          </div>
          <div className="plans-action"><a href="#konsultasi" className="button primary">Cari paket yang sesuai <ArrowRight size={18} /></a></div>
        </section>

        <section className="field-section" id="lapangan">
          <ProfileFilm />
          <div className="section wrap" id="bukti">
            <h2 className="news-heading" id="berita">Berita &amp; riset.</h2>
            <div className="news-layout">
              <article className="news-lead">
                <a href={leadNews.href} target="_blank" rel="noreferrer">
                  <div className="news-image"><img className="scroll-image" src={leadNews.image} alt="Bak bundar di fasilitas pembenihan udang" loading="lazy" /></div>
                  <div className="news-meta">{leadNews.source} <time dateTime={leadNews.date}>{leadNews.published}</time></div>
                  <h3>{leadNews.title} <ArrowUpRight size={23} aria-hidden="true" /></h3>
                  <p>{leadNews.summary}</p>
                </a>
              </article>
              <ul className="news-list">
                {otherNews.map(item => (
                  <li key={item.href}>
                    <article>
                      <a href={item.href} target="_blank" rel="noreferrer">
                        <img className="news-thumbnail" src={item.image} alt="" loading="lazy" />
                        <div>
                          <div className="news-meta">{item.source} {item.published && <time dateTime={item.date}>{item.published}</time>}</div>
                          <h3>{item.title}</h3>
                        </div>
                        <ArrowUpRight size={19} aria-hidden="true" />
                      </a>
                    </article>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section wrap company" id="tentang">
          <div>
            <h2>Tentang Aerasea.</h2>
            <p className="company-intro">Aerasea adalah merek operasional PT Media Teknologi Celebes. Berbasis di Makassar, kami mengembangkan perangkat dan aplikasi pemantauan untuk pembudidaya.</p>
          </div>
          <figure className="founder"><img src="/abdul-salam.webp" alt="Abdul Salam Achmad berdiri di lokasi tambak" loading="lazy" width="720" height="1280" /><figcaption><strong>Abdul Salam Achmad</strong><span>Direktur PT Media Teknologi Celebes</span></figcaption></figure>
        </section>

        <section className="consult-section" id="konsultasi">
          <div className="wrap consult-layout">
            <div><h2>Temukan sistem untuk kolam Anda.</h2><p>Jawab tiga pertanyaan singkat. Bawa rekomendasi awal dan jawaban Anda ke percakapan WhatsApp dengan tim Aerasea.</p><a className="text-link" href={contactWhatsApp()} target="_blank" rel="noreferrer">Langsung ke WhatsApp <ArrowUpRight size={17} /></a></div>
            <Consultation />
          </div>
        </section>

        <section className="section wrap contact" id="kontak">
          <div id="lokasi">
            <h2>Hubungi Aerasea.</h2>
            <address><a href="tel:+6285179608280">+62 851-7960-8280</a><a href={`mailto:${email}`}>{email}</a><p>{address}</p></address>
            <a className="text-link" href={maps} target="_blank" rel="noreferrer">Buka Google Maps <ArrowUpRight size={17} /></a>
          </div>
          <iframe title="Peta lokasi Aerasea di Tamalanrea, Makassar" src="https://www.google.com/maps?q=Jl.+Keindahan+1,+BTP+Blok+AA+No.19,+Tamalanrea,+Makassar&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <a href="#top" className="brand"><img src="/aerasealogo.png" alt="Aerasea" width="109" height="41" /><span>PT Media Teknologi Celebes</span></a>
          <a className="text-link" href="https://www.instagram.com/aerasea.epi/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={16} /></a>
          <small>© 2026 PT Media Teknologi Celebes</small>
        </div>
      </footer>
    </>
  );
}
