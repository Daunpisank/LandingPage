import React, { useEffect, useRef, useState } from 'react';
import { SEO_SITE } from '../data/seoConfig';
import { LOCATION_PAGES } from '../data/locationPagesData';
import { PARENT_TESTIMONIALS, WHATSAPP_CONFIG, buildWhatsAppLink } from '../data/clinicData';

interface BangkalanLandingPageProps {
  onNavigate?: (path: string) => void;
}

const BANGKALAN_FAQS = [
  {
    q: '1. Kapan usia ideal anak menjalani sunat?',
    a: 'Sunat dapat dilakukan mulai usia bayi hingga usia sekolah dasar, tergantung kesiapan anak dan pertimbangan medis. Pada anak usia SD (sekitar 6–12 tahun), komunikasi biasanya lebih mudah sehingga anak bisa diajak bekerja sama dengan baik.',
  },
  {
    q: '2. Apakah tindakan sunat terasa sakit?',
    a: 'Sebelum tindakan dimulai, dokter memberikan pembiusan lokal agar area tindakan menjadi kebas sehingga rasa nyeri dapat ditekan seminimal mungkin. Pasien umumnya hanya merasakan sentuhan atau tekanan ringan selama prosedur berlangsung.',
  },
  {
    q: '3. Berapa lama durasi proses sunat dari datang sampai selesai?',
    a: 'Tindakan inti umumnya berlangsung sekitar 10 hingga 20 menit tergantung kondisi dan metode yang dipilih. Sebaiknya siapkan waktu total sekitar 45 menit termasuk sesi konsultasi awal dan edukasi perawatan pasca-sunat.',
  },
  {
    q: '4. Berapa biaya sunat di Sunat Nano Bangkalan?',
    a: 'Biaya layanan di Sunat Nano Bangkalan mulai dari Rp 1.600.000 (Nano Klamp REG) dan mulai Rp 2.400.000 (Glans Pro Bipolar Pen Sealer) tergantung kategori usia serta paket yang dipilih. Harga final akan dikonfirmasi secara transparan saat konsultasi sebelum tindakan dilakukan.',
  },
  {
    q: '5. Bagaimana perawatan setelah sunat di rumah?',
    a: 'Orang tua dan pasien akan menerima panduan tertulis mengenai cara menjaga area tetap bersih dan kering, penggunaan celana longgar, anjuran minum obat sesuai resep, serta pantangan sementara aktivitas berat seperti bersepeda atau berenang.',
  },
  {
    q: '6. Apakah ada jadwal kontrol setelah tindakan?',
    a: 'Ya, tersedia pendampingan kontrol atau pemantauan lanjutan melalui WhatsApp maupun kunjungan klinik untuk memastikan pemulihan berjalan baik. Jika menggunakan metode klamp, dokter akan menjadwalkan waktu pelepasan alat sesuai instruksi medis.',
  },
  {
    q: '7. Bagaimana persiapan sebelum membawa anak sunat?',
    a: 'Pastikan anak tidur cukup, sudah makan 1–2 jam sebelum jadwal, mengenakan pakaian longgar, dan diberi pemahaman positif tanpa menakut-nakuti. Sampaikan kepada dokter jika anak memiliki riwayat alergi obat atau sedang kurang sehat.',
  },
  {
    q: '8. Apakah melayani sunat dewasa dengan privasi terjaga?',
    a: 'Ya, kami melayani pasien remaja dan dewasa di Bangkalan dengan jadwal kunjungan teratur serta ruang tindakan privat. Dokter juga memberikan penjelasan khusus mengenai waktu aman kembali bekerja atau beraktivitas normal.',
  },
  {
    q: '9. Apa perbedaan sunat klamp dan metode modern tanpa jahitan lainnya?',
    a: 'Nano Klamp memakai pelindung klamp ringan sekali pakai yang dilepas beberapa hari kemudian, sedangkan metode Glans Pro Bipolar Pen Sealer merapikan jaringan tanpa jahitan dan tanpa alat yang menempel. Dokter akan membantu memilih metode paling sesuai saat konsultasi.',
  },
] as const;

function upsertMeta(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export const BangkalanLandingPage: React.FC<BangkalanLandingPageProps> = ({ onNavigate }) => {
  const loc = LOCATION_PAGES['sunat-bangkalan'];
  const canonicalUrl = `${SEO_SITE.domain}/sunat-bangkalan`;
  const heroImageUrl = `${SEO_SITE.domain}/assets/aistudio/bangkalan_7a4e7efa.jpg`;
  const bangkalanTestimonial =
    PARENT_TESTIMONIALS.find((t) => t.id === 'testi-3') ?? PARENT_TESTIMONIALS[0];

  const seoTitle = 'Rumah Sunat Modern Bangkalan | Sunat Anak & Dewasa Aman';
  const seoDescription =
    'Rumah sunat modern Bangkalan untuk anak & dewasa. Alat steril, nyaman, didampingi tenaga medis, harga transparan. Booking konsultasi via WhatsApp.';

  const [nama, setNama] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [usia, setUsia] = useState('');
  const [layanan, setLayanan] = useState('Sunat Anak (Nano Klamp / Bipolar)');
  const [tanggal, setTanggal] = useState('');
  const [catatan, setCatatan] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [showStickyMobile, setShowStickyMobile] = useState(false);

  const bookingRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.title = seoTitle;
    upsertCanonical(canonicalUrl);
    upsertMeta('meta[name="description"]', 'name', 'description', seoDescription);
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', SEO_SITE.locale);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SEO_SITE.brandName);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', seoTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', seoDescription);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', heroImageUrl);
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', loc.imageAlt);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seoTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seoDescription);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', heroImageUrl);
    upsertMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', loc.imageAlt);

    const schemaPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'MedicalClinic',
          '@id': `${canonicalUrl}#clinic`,
          name: loc.clinicName,
          url: canonicalUrl,
          image: heroImageUrl,
          description: seoDescription,
          telephone: loc.phoneInternational,
          email: SEO_SITE.email,
          priceRange: SEO_SITE.priceRange,
          openingHours: loc.openingHoursSchema,
          hasMap: loc.mapDirectUrl,
          sameAs: SEO_SITE.sameAs,
          address: {
            '@type': 'PostalAddress',
            streetAddress: loc.streetAddress,
            addressLocality: 'Bangkalan',
            addressRegion: 'Jawa Timur',
            postalCode: loc.postalCode,
            addressCountry: 'ID',
          },
          areaServed: {
            '@type': 'AdministrativeArea',
            name: 'Kabupaten Bangkalan, Jawa Timur',
          },
        },
        {
          '@type': 'Service',
          name: 'Rumah Sunat Modern Bangkalan untuk Anak & Dewasa',
          serviceType: 'Layanan Khitan / Sunat Modern',
          provider: {
            '@id': `${canonicalUrl}#clinic`,
          },
          areaServed: 'Bangkalan',
          url: canonicalUrl,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Beranda',
              item: `${SEO_SITE.domain}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Layanan',
              item: `${SEO_SITE.domain}/layanan.html`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Rumah Sunat Modern Bangkalan',
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: BANGKALAN_FAQS.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
      ],
    };

    const scriptId = 'dynamic-seo-jsonld-bangkalan';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schemaPayload);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [canonicalUrl, heroImageUrl, loc, seoDescription, seoTitle]);

  useEffect(() => {
    const onScroll = () => {
      const scrolledPastHero = window.scrollY > 380;
      let nearBooking = false;
      if (bookingRef.current) {
        const rect = bookingRef.current.getBoundingClientRect();
        nearBooking = rect.top < window.innerHeight - 100 && rect.bottom > 100;
      }
      setShowStickyMobile(scrolledPastHero && !nearBooking);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBookingSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!nama.trim() || !whatsapp.trim() || !usia.trim()) {
      setFormError('Mohon lengkapi Nama Lengkap, Nomor WhatsApp, dan Usia Pasien terlebih dahulu.');
      return;
    }
    setFormError(null);

    const lines = [
      'Halo Admin Sunat Nano Bangkalan, saya ingin booking layanan sunat modern:',
      `- Nama: ${nama.trim()}`,
      `- No. WhatsApp: ${whatsapp.trim()}`,
      `- Usia Pasien: ${usia.trim()}`,
      `- Layanan: ${layanan}`,
      `- Tanggal Preferensi: ${tanggal || 'Menyesuaikan jadwal tersedia'}`,
      `- Catatan: ${catatan.trim() || '-'}`,
    ];
    const url = buildWhatsAppLink(lines.join('\n'));
    setFallbackUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleInternalRoute = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <div className="rsm-bangkalan-page pt-20 sm:pt-24" id="rsm-bangkalan-root">
      {/* Sub-navigasi anchor ringan di bawah header utama */}
      <nav className="rsm-bangkalan-subnav" aria-label="Navigasi Halaman Sunat Modern Bangkalan">
        <div className="rsm-bangkalan-container rsm-bangkalan-subnav-inner">
          <span className="rsm-bangkalan-subnav-brand">Sunat Nano · Cabang Bangkalan</span>
          <div className="rsm-bangkalan-subnav-links">
            <a href="#keunggulan">Keunggulan</a>
            <a href="#layanan">Layanan</a>
            <a href="#harga">Biaya</a>
            <a href="#alur">Alur</a>
            <a href="#tim-medis">Tim Medis</a>
            <a href="#lokasi">Lokasi</a>
            <a href="#faq">FAQ</a>
          </div>
          <a
            href={buildWhatsAppLink(
              'Halo Sunat Nano Bangkalan, saya ingin konsultasi dan booking layanan sunat modern di Bangkalan.'
            )}
            className="rsm-bangkalan-btn rsm-bangkalan-btn-sm rsm-bangkalan-btn-wa"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Admin
          </a>
        </div>
      </nav>

      {/* 1. HERO SECTION ABOVE THE FOLD */}
      <section className="rsm-bangkalan-hero" aria-labelledby="rsm-hero-title">
        <div className="rsm-bangkalan-container rsm-bangkalan-hero-grid">
          <div className="rsm-bangkalan-hero-content">
            <nav className="rsm-bangkalan-breadcrumb" aria-label="Breadcrumb">
              <a href="/index.html">Beranda</a>
              <span aria-hidden="true">/</span>
              <a href="/layanan.html">Layanan</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Rumah Sunat Modern Bangkalan</span>
            </nav>

            <span className="rsm-bangkalan-eyebrow">
              Layanan Sunat Modern di Bangkalan · Ruko Khayangan, Burneh
            </span>

            <h1 id="rsm-hero-title" className="rsm-bangkalan-h1">
              Rumah Sunat Modern Bangkalan untuk Anak &amp; Dewasa
            </h1>

            <p className="rsm-bangkalan-lead">
              Proses khitan yang aman, nyaman untuk anak maupun dewasa, menggunakan alat steril,
              konsultasi dokter sebelum tindakan, pendampingan perawatan pasca-sunat, serta informasi
              biaya yang transparan sejak awal di <strong>Sunat Nano Circumcision Bangkalan</strong>.
            </p>

            <div className="rsm-bangkalan-hero-cta">
              <a
                href={buildWhatsAppLink(
                  'Halo Sunat Nano Bangkalan, saya ingin booking jadwal sunat modern di Bangkalan.'
                )}
                className="rsm-bangkalan-btn rsm-bangkalan-btn-wa rsm-bangkalan-btn-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Booking via WhatsApp
              </a>
              <a
                href="#layanan"
                className="rsm-bangkalan-btn rsm-bangkalan-btn-outline rsm-bangkalan-btn-lg"
              >
                Lihat Layanan
              </a>
            </div>

            <ul className="rsm-bangkalan-trust-list" aria-label="Jaminan Layanan">
              <li>Didampingi dokter &amp; tenaga medis</li>
              <li>Alat steril &amp; sekali pakai</li>
              <li>Ruang tindakan nyaman &amp; privat</li>
              <li>Pendampingan aftercare hingga pulih</li>
            </ul>
          </div>

          <div className="rsm-bangkalan-hero-media">
            <figure className="rsm-bangkalan-media-card">
              <img
                src="/assets/aistudio/bangkalan_7a4e7efa.jpg"
                alt="Gedung Klinik Sunat Nano Circumcision cabang Bangkalan di Ruko Khayangan Burneh"
                width={640}
                height={460}
                decoding="async"
                fetchPriority="high"
                className="rsm-bangkalan-hero-img"
              />
              <figcaption className="rsm-bangkalan-media-caption">
                Lokasi klinik bersih dan ramah anak di <strong>Ruko Khayangan, Burneh, Bangkalan</strong>.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. KENAPA MEMILIH SUNAT NANO BANGKALAN */}
      <section id="keunggulan" className="rsm-bangkalan-section rsm-bangkalan-section-alt">
        <div className="rsm-bangkalan-container">
          <header className="rsm-bangkalan-section-head">
            <span className="rsm-bangkalan-tag">Kenapa Memilih Sunat Nano Bangkalan</span>
            <h2 className="rsm-bangkalan-h2">Pendekatan Tenang untuk Anak, Privat untuk Dewasa</h2>
            <p className="rsm-bangkalan-subtitle">
              Kami memahami kekhawatiran orang tua maupun pasien dewasa sebelum sunat. Setiap tahap
              dirancang agar proses berjalan tertib, jelas, dan minim rasa cemas.
            </p>
          </header>

          <div className="rsm-bangkalan-grid-3">
            <article className="rsm-bangkalan-card">
              <h3 className="rsm-bangkalan-h3">1. Penanganan Medis Terarah</h3>
              <p>
                Tindakan ditangani langsung oleh dokter dan tenaga medis berpengalaman setelah
                pemeriksaan awal kondisi anatomis pasien.
              </p>
            </article>
            <article className="rsm-bangkalan-card">
              <h3 className="rsm-bangkalan-h3">2. Bius Tanpa Jarum &amp; Minim Nyeri</h3>
              <p>
                Prosedur pembiusan modern dilakukan tanpa jarum suntik yang menakutkan guna menjaga
                kenyamanan pasien selama tindakan berlangsung.
              </p>
            </article>
            <article className="rsm-bangkalan-card">
              <h3 className="rsm-bangkalan-h3">3. Alat Steril &amp; Higienis</h3>
              <p>
                Perlengkapan tindakan menggunakan standar sterilisasi medis, ruang ber-AC, dan bahan
                habis pakai tersegel demi keamanan pasien.
              </p>
            </article>
            <article className="rsm-bangkalan-card">
              <h3 className="rsm-bangkalan-h3">4. Biaya Transparan Sejak Awal</h3>
              <p>
                Estimasi biaya sunat Bangkalan dijelaskan di awal konsultasi beserta rincian fasilitas
                dan paket obat perawatan rumah.
              </p>
            </article>
            <article className="rsm-bangkalan-card">
              <h3 className="rsm-bangkalan-h3">5. Suasana Ramah Anak &amp; Aftercare</h3>
              <p>
                Tersedia area bermain anak di klinik serta panduan perawatan setelah sunat lengkap
                dengan pendampingan WhatsApp hingga pulih.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. SECTION LAYANAN */}
      <section id="layanan" className="rsm-bangkalan-section">
        <div className="rsm-bangkalan-container">
          <header className="rsm-bangkalan-section-head">
            <span className="rsm-bangkalan-tag">Layanan Klinik Sunat Bangkalan</span>
            <h2 className="rsm-bangkalan-h2">Pilihan Layanan Sunat Modern di Bangkalan</h2>
            <p className="rsm-bangkalan-subtitle">
              Pemilihan metode disesuaikan dengan usia, kondisi fisik, dan rekomendasi medis saat
              konsultasi. Lihat juga daftar lengkap di{' '}
              <a href="/layanan.html" className="rsm-bangkalan-link">
                halaman layanan utama
              </a>
              .
            </p>
          </header>

          <div className="rsm-bangkalan-grid-3">
            <article className="rsm-bangkalan-card rsm-bangkalan-card-flex">
              <div>
                <span className="rsm-bangkalan-badge">Favorit Orang Tua</span>
                <h3 className="rsm-bangkalan-h3">Sunat Anak &amp; Bayi Bangkalan</h3>
                <p>
                  Layanan rumah sunat anak (reguler, anak gemuk tanpa diet dulu, dan ABK) dengan
                  komunikasi tenang serta pendampingan orang tua di ruang tindakan.
                </p>
              </div>
              <a
                href={buildWhatsAppLink(
                  'Halo Sunat Nano Bangkalan, saya ingin konsultasi layanan Sunat Anak di Bangkalan.'
                )}
                className="rsm-bangkalan-btn rsm-bangkalan-btn-wa rsm-bangkalan-btn-block"
                target="_blank"
                rel="noopener noreferrer"
              >
                Tanya &amp; Booking via WhatsApp
              </a>
            </article>

            <article className="rsm-bangkalan-card rsm-bangkalan-card-flex">
              <div>
                <span className="rsm-bangkalan-badge">Privat &amp; Praktis</span>
                <h3 className="rsm-bangkalan-h3">Sunat Remaja &amp; Dewasa Bangkalan</h3>
                <p>
                  Penanganan khitan untuk remaja dan dewasa dengan privasi terjaga, metode Bipolar
                  tanpa jahitan, serta panduan pemulihan agar lekas beraktivitas.
                </p>
              </div>
              <a
                href={buildWhatsAppLink(
                  'Halo Sunat Nano Bangkalan, saya ingin konsultasi jadwal Sunat Dewasa di Bangkalan.'
                )}
                className="rsm-bangkalan-btn rsm-bangkalan-btn-wa rsm-bangkalan-btn-block"
                target="_blank"
                rel="noopener noreferrer"
              >
                Konsultasi Sunat Dewasa
              </a>
            </article>

            <article className="rsm-bangkalan-card rsm-bangkalan-card-flex">
              <div>
                <span className="rsm-bangkalan-badge">Metode Modern</span>
                <h3 className="rsm-bangkalan-h3">Nano Klamp &amp; Glans Pro Bipolar</h3>
                <p>
                  Opsi metode modern Nano Klamp (pelindung ringan) maupun teknologi Bipolar Pen
                  Sealer tanpa jahitan dan tanpa lepas alat untuk meminimalkan perdarahan.
                </p>
              </div>
              <a
                href={buildWhatsAppLink(
                  'Halo Sunat Nano Bangkalan, saya ingin tahu rekomendasi metode Nano Klamp atau Bipolar.'
                )}
                className="rsm-bangkalan-btn rsm-bangkalan-btn-wa rsm-bangkalan-btn-block"
                target="_blank"
                rel="noopener noreferrer"
              >
                Cek Kecocokan Metode
              </a>
            </article>

            <article className="rsm-bangkalan-card rsm-bangkalan-card-flex">
              <div>
                <span className="rsm-bangkalan-badge">Tahap Awal &amp; Home Visit</span>
                <h3 className="rsm-bangkalan-h3">Konsultasi Pra-Sunat &amp; Home Visit</h3>
                <p>
                  Pemeriksaan awal kondisi anatomis, edukasi persiapan mental anak, serta opsi
                  tindakan Home Visit oleh tim medis ke rumah area Bangkalan &amp; Madura.
                </p>
              </div>
              <a
                href={buildWhatsAppLink(
                  'Halo Sunat Nano Bangkalan, saya ingin jadwal konsultasi pra-sunat / Home Visit di Bangkalan.'
                )}
                className="rsm-bangkalan-btn rsm-bangkalan-btn-wa rsm-bangkalan-btn-block"
                target="_blank"
                rel="noopener noreferrer"
              >
                Jadwalkan Konsultasi
              </a>
            </article>

            <article className="rsm-bangkalan-card rsm-bangkalan-card-flex">
              <div>
                <span className="rsm-bangkalan-badge">Aftercare</span>
                <h3 className="rsm-bangkalan-h3">Kontrol &amp; Perawatan Setelah Sunat</h3>
                <p>
                  Evaluasi pemulihan pasca-tindakan oleh tenaga medis serta pendampingan perawatan di
                  rumah. Baca juga{' '}
                  <a href="/edukasi/perawatan-pasca-sunat/" className="rsm-bangkalan-link">
                    panduan perawatan setelah sunat
                  </a>{' '}
                  dan{' '}
                  <a
                    href="/blog/keunggulan-metode-sunat-nano-klemp-bangkalan"
                    onClick={(e) =>
                      handleInternalRoute(e, '/blog/keunggulan-metode-sunat-nano-klemp-bangkalan')
                    }
                    className="rsm-bangkalan-link"
                  >
                    artikel Nano Klemp Bangkalan
                  </a>
                  .
                </p>
              </div>
              <a
                href={buildWhatsAppLink(
                  'Halo Sunat Nano Bangkalan, saya ingin bertanya tentang kontrol dan perawatan aftercare.'
                )}
                className="rsm-bangkalan-btn rsm-bangkalan-btn-wa rsm-bangkalan-btn-block"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hubungi Tim Aftercare
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* 4. SECTION HARGA TRANSPARAN */}
      <section id="harga" className="rsm-bangkalan-section rsm-bangkalan-section-alt">
        <div className="rsm-bangkalan-container">
          <header className="rsm-bangkalan-section-head">
            <span className="rsm-bangkalan-tag">Biaya Sunat Bangkalan</span>
            <h2 className="rsm-bangkalan-h2">Estimasi Paket &amp; Fasilitas yang Transparan</h2>
            <p className="rsm-bangkalan-subtitle">
              Rincian paket resmi berikut disiapkan agar keluarga memiliki gambaran anggaran yang
              jelas. <strong>Catatan: harga final dikonfirmasi saat konsultasi</strong> sesuai metode
              dan kategori pasien.
            </p>
          </header>

          <div className="rsm-bangkalan-table-wrap">
            <table className="rsm-bangkalan-table">
              <thead>
                <tr>
                  <th scope="col">Paket Layanan</th>
                  <th scope="col">Kategori Pasien</th>
                  <th scope="col">Fasilitas Termasuk</th>
                  <th scope="col">Estimasi Biaya</th>
                  <th scope="col">Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Nano Klamp REG</strong>
                  </td>
                  <td>Anak Reguler, Gemuk, ABK</td>
                  <td>
                    Bius tanpa jarum, tanpa jahitan konvensional, panduan perawatan rumah, hadiah Mobil
                    Remote
                  </td>
                  <td>
                    Mulai <strong>Rp 1.600.000</strong>
                  </td>
                  <td>
                    <a
                      href={buildWhatsAppLink(
                        'Halo Sunat Nano Bangkalan, mohon info paket Nano Klamp REG di Bangkalan.'
                      )}
                      className="rsm-bangkalan-link-cta"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Tanya Paket
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Nano Klamp VIP</strong>
                  </td>
                  <td>Anak Reguler, Gemuk, ABK</td>
                  <td>
                    Bius tanpa jarum, pelindung klamp ringan, pendampingan kontrol &amp; perawatan
                    lengkap, hadiah Mobil Remote
                  </td>
                  <td>
                    Mulai <strong>Rp 1.900.000</strong>
                  </td>
                  <td>
                    <a
                      href={buildWhatsAppLink(
                        'Halo Sunat Nano Bangkalan, mohon info paket Nano Klamp VIP di Bangkalan.'
                      )}
                      className="rsm-bangkalan-link-cta"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Tanya Paket
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Glans Pro Bipolar Pen Sealer REG</strong>
                  </td>
                  <td>Anak Reguler, Gemuk, ABK, Dewasa</td>
                  <td>
                    Bius tanpa jarum, tanpa jahitan &amp; tanpa lepas alat, hasil rapi, hadiah Mobil
                    Remote (anak)
                  </td>
                  <td>
                    Mulai <strong>Rp 2.400.000</strong>
                  </td>
                  <td>
                    <a
                      href={buildWhatsAppLink(
                        'Halo Sunat Nano Bangkalan, mohon info paket Glans Pro Bipolar REG di Bangkalan.'
                      )}
                      className="rsm-bangkalan-link-cta"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Tanya Paket
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Glans Pro Bipolar Pen Sealer VIP</strong>
                  </td>
                  <td>Anak, Dewasa &amp; Kondisi Khusus</td>
                  <td>
                    Bius tanpa jarum, tanpa perban &amp; tanpa lepas alat, pendampingan VIP penuh,
                    hadiah Mobil Remote (anak)
                  </td>
                  <td>
                    Mulai <strong>Rp 2.700.000</strong> (Dewasa Rp 3.500.000)
                  </td>
                  <td>
                    <a
                      href={buildWhatsAppLink(
                        'Halo Sunat Nano Bangkalan, mohon info paket Glans Pro Bipolar VIP di Bangkalan.'
                      )}
                      className="rsm-bangkalan-link-cta"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Tanya Paket
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="rsm-bangkalan-price-note">
            *Harga final dikonfirmasi saat konsultasi setelah pemeriksaan dokter. Detail perbandingan
            semua kategori tersedia di{' '}
            <a href="/metode.html" className="rsm-bangkalan-link">
              halaman Metode &amp; Harga lengkap
            </a>
            .
          </p>
        </div>
      </section>

      {/* 5. SECTION ALUR LAYANAN 4 LANGKAH */}
      <section id="alur" className="rsm-bangkalan-section">
        <div className="rsm-bangkalan-container">
          <header className="rsm-bangkalan-section-head">
            <span className="rsm-bangkalan-tag">Alur Kunjungan</span>
            <h2 className="rsm-bangkalan-h2">4 Langkah Mudah Sunat di Sunat Nano Bangkalan</h2>
          </header>

          <ol className="rsm-bangkalan-steps">
            <li className="rsm-bangkalan-step">
              <span className="rsm-bangkalan-step-num" aria-hidden="true">
                01
              </span>
              <h3 className="rsm-bangkalan-h3">Konsultasi</h3>
              <p>
                Diskusi jadwal, riwayat kesehatan pasien, serta pemeriksaan awal untuk menentukan
                metode paling aman.
              </p>
            </li>
            <li className="rsm-bangkalan-step">
              <span className="rsm-bangkalan-step-num" aria-hidden="true">
                02
              </span>
              <h3 className="rsm-bangkalan-h3">Tindakan</h3>
              <p>
                Dilakukan singkat (±10–20 menit) di ruang bersih dengan peralatan steril; orang tua
                boleh mendampingi anak.
              </p>
            </li>
            <li className="rsm-bangkalan-step">
              <span className="rsm-bangkalan-step-num" aria-hidden="true">
                03
              </span>
              <h3 className="rsm-bangkalan-h3">Edukasi Perawatan</h3>
              <p>
                Tenaga medis menjelaskan aturan kebersihan, aktivitas aman, dan jadwal perawatan di
                rumah dengan bahasa yang mudah.
              </p>
            </li>
            <li className="rsm-bangkalan-step">
              <span className="rsm-bangkalan-step-num" aria-hidden="true">
                04
              </span>
              <h3 className="rsm-bangkalan-h3">Kontrol</h3>
              <p>
                Pemantauan perkembangan pemulihan melalui konsultasi WhatsApp maupun kunjungan kontrol
                klinik sesuai jadwal.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* 6. SECTION TIM MEDIS & 7. STANDAR KEAMANAN */}
      <section id="tim-medis" className="rsm-bangkalan-section rsm-bangkalan-section-alt">
        <div className="rsm-bangkalan-container rsm-bangkalan-split-2">
          <article className="rsm-bangkalan-panel">
            <span className="rsm-bangkalan-tag">Tim Medis</span>
            <h2 className="rsm-bangkalan-h2">Ditangani Dokter &amp; Tenaga Medis Berpengalaman</h2>
            <div className="rsm-bangkalan-doctor-box">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.27.24_2__2128d973.jpeg"
                alt="Meja layanan dan tim Sunat Nano Circumcision yang siap menyambut pasien"
                width={112}
                height={112}
                loading="lazy"
                decoding="async"
                className="rsm-bangkalan-doctor-img"
              />
              <div>
                <h3 className="rsm-bangkalan-h3">Tim Medis Sunat Nano Bangkalan</h3>
                <p className="rsm-bangkalan-muted">
                  Dokter &amp; Praktisi Khitan Modern (Anak, Bayi, ABK &amp; Dewasa)
                </p>
                <p className="rsm-bangkalan-muted">
                  Kredensial &amp; izin praktik dokter resmi terpasang di klinik Bangkalan.
                </p>
              </div>
            </div>
            <p className="rsm-bangkalan-mt">
              Setiap tindakan sunat anak maupun dewasa di Bangkalan diawali penilaian klinis yang
              cermat serta komunikasi sabar yang menghargai kenyamanan dan privasi pasien.
            </p>
          </article>

          <article className="rsm-bangkalan-panel">
            <span className="rsm-bangkalan-tag">Standar Keamanan &amp; Sterilitas</span>
            <h2 className="rsm-bangkalan-h2">Protokol Medis yang Jelas &amp; Terjaga</h2>
            <ul className="rsm-bangkalan-checklist">
              <li>
                <strong>Sterilisasi Alat &amp; IPAL:</strong> Instrumen medis disterilkan sesuai
                prosedur dengan perlengkapan sekali pakai dan pengelolaan limbah medis terstandar.
              </li>
              <li>
                <strong>Ruang Tindakan Higienis:</strong> Ruangan ber-AC dibersihkan berkala sebelum
                dan sesudah tindakan dengan pencahayaan medis memadai.
              </li>
              <li>
                <strong>Informed Consent:</strong> Penjelasan metode, biaya, dan persetujuan
                orang tua/pasien sebelum tindakan dimulai.
              </li>
              <li>
                <strong>Pendampingan Orang Tua:</strong> Orang tua dapat menemani anak selama
                tindakan agar rasa cemas berkurang secara alami.
              </li>
              <li>
                <strong>Aftercare Terpantau:</strong> Panduan perawatan setelah sunat tertulis +
                konsultasi WhatsApp pasca-tindakan.
              </li>
            </ul>
          </article>
        </div>
      </section>

      {/* 8. SECTION TESTIMONI ASLI BANGKALAN */}
      <section id="testimoni" className="rsm-bangkalan-section">
        <div className="rsm-bangkalan-container">
          <header className="rsm-bangkalan-section-head">
            <span className="rsm-bangkalan-tag">Cerita Keluarga di Bangkalan</span>
            <h2 className="rsm-bangkalan-h2">Pengalaman Pasien di Sunat Nano Bangkalan</h2>
          </header>

          <div className="rsm-bangkalan-testimonial-box">
            <p className="rsm-bangkalan-quote">“{bangkalanTestimonial.quote}”</p>
            <p className="rsm-bangkalan-muted">
              — {bangkalanTestimonial.parentName} · {bangkalanTestimonial.cityAndService}
            </p>
          </div>
        </div>
      </section>

      {/* 9. SECTION LOKASI & AREA LAYANAN BANGKALAN */}
      <section id="lokasi" className="rsm-bangkalan-section rsm-bangkalan-section-alt">
        <div className="rsm-bangkalan-container rsm-bangkalan-split-2">
          <div>
            <span className="rsm-bangkalan-tag">Lokasi &amp; Area Layanan</span>
            <h2 className="rsm-bangkalan-h2">Kunjungi Klinik Sunat Nano Bangkalan</h2>

            <dl className="rsm-bangkalan-nap">
              <dt>Nama Klinik</dt>
              <dd>{loc.clinicName}</dd>

              <dt>Alamat Lengkap (Bangkalan)</dt>
              <dd>{loc.fullAddress}</dd>

              <dt>WhatsApp / Telepon Resmi</dt>
              <dd>
                <a
                  href={buildWhatsAppLink(loc.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {loc.phoneDisplay}
                </a>
              </dd>

              <dt>Jam Operasional</dt>
              <dd>{loc.openingHoursLabel}</dd>
            </dl>

            <h3 className="rsm-bangkalan-h3 rsm-bangkalan-mt">Area Layanan Sekitar Bangkalan</h3>
            <p>
              Melayani kunjungan klinik maupun konsultasi Home Visit untuk keluarga di wilayah:{' '}
              <strong>
                Bangkalan Kota, Burneh, Socah, Kamal, Labang, Tanah Merah, Kwanyar, Arosbaya,
                Klampis, hingga Sampang, Pamekasan, dan Sumenep.
              </strong>
            </p>

            <a
              href={loc.mapDirectUrl}
              className="rsm-bangkalan-btn rsm-bangkalan-btn-outline rsm-bangkalan-mt"
              target="_blank"
              rel="noopener noreferrer"
            >
              Buka Rute di Google Maps
            </a>
          </div>

          <div className="rsm-bangkalan-map-box">
            <iframe
              title={`Peta Lokasi ${loc.clinicName}`}
              src={loc.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rsm-bangkalan-map-iframe"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* 10. SECTION FAQ (Terlihat di halaman & sinkron 1-to-1 dengan FAQPage JSON-LD) */}
      <section id="faq" className="rsm-bangkalan-section">
        <div className="rsm-bangkalan-container">
          <header className="rsm-bangkalan-section-head">
            <span className="rsm-bangkalan-tag">Pertanyaan Umum</span>
            <h2 className="rsm-bangkalan-h2">FAQ Seputar Sunat Modern di Bangkalan</h2>
          </header>

          <div className="rsm-bangkalan-faq-list">
            {BANGKALAN_FAQS.map((item, idx) => (
              <details key={item.q} className="rsm-bangkalan-faq-item" open={idx < 2}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. SECTION BOOKING VIA WHATSAPP */}
      <section
        id="booking"
        ref={bookingRef}
        className="rsm-bangkalan-section rsm-bangkalan-section-alt"
      >
        <div className="rsm-bangkalan-container">
          <div className="rsm-bangkalan-booking-wrap">
            <div>
              <span className="rsm-bangkalan-tag">Formulir Pendaftaran Bangkalan</span>
              <h2 className="rsm-bangkalan-h2">Jadwalkan Konsultasi atau Sunat di Bangkalan</h2>
              <p className="rsm-bangkalan-subtitle">
                Isi formulir singkat ini untuk langsung terhubung ke WhatsApp admin{' '}
                <strong>Sunat Nano Bangkalan</strong>. Admin kami akan mengonfirmasi jadwal tindakan
                maupun Home Visit yang tersedia.
              </p>
              <ul className="rsm-bangkalan-checklist rsm-bangkalan-mt">
                <li>Konsultasi awal gratis tanpa paksaan memilih paket sebelum diperiksa.</li>
                <li>Pesan otomatis terformat rapi saat dialihkan ke WhatsApp.</li>
                <li>Jam layanan: {loc.openingHoursLabel}.</li>
              </ul>
            </div>

            <form onSubmit={handleBookingSubmit} className="rsm-bangkalan-form" noValidate>
              <div className="rsm-bangkalan-field">
                <label htmlFor="rsm-nama">Nama Lengkap (Orang Tua / Pasien) *</label>
                <input
                  type="text"
                  id="rsm-nama"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  required
                  placeholder="Contoh: Ayah Dimas / Bunda Rina"
                  autoComplete="name"
                />
              </div>

              <div className="rsm-bangkalan-field-row">
                <div className="rsm-bangkalan-field">
                  <label htmlFor="rsm-wa">Nomor WhatsApp Aktif *</label>
                  <input
                    type="tel"
                    id="rsm-wa"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    required
                    placeholder="08xxxxxxxxxx"
                    autoComplete="tel"
                  />
                </div>
                <div className="rsm-bangkalan-field">
                  <label htmlFor="rsm-usia">Usia Pasien *</label>
                  <input
                    type="text"
                    id="rsm-usia"
                    value={usia}
                    onChange={(e) => setUsia(e.target.value)}
                    required
                    placeholder="Contoh: 8 tahun"
                  />
                </div>
              </div>

              <div className="rsm-bangkalan-field-row">
                <div className="rsm-bangkalan-field">
                  <label htmlFor="rsm-layanan">Jenis Layanan *</label>
                  <select
                    id="rsm-layanan"
                    value={layanan}
                    onChange={(e) => setLayanan(e.target.value)}
                    required
                  >
                    <option value="Sunat Anak (Nano Klamp / Bipolar)">
                      Sunat Anak (Nano Klamp / Bipolar)
                    </option>
                    <option value="Sunat Dewasa">Sunat Dewasa</option>
                    <option value="Nano Klamp (REG / VIP)">Nano Klamp (REG / VIP)</option>
                    <option value="Glans Pro Bipolar Pen Sealer">
                      Glans Pro Bipolar Pen Sealer
                    </option>
                    <option value="Layanan Home Visit Bangkalan">Layanan Home Visit Bangkalan</option>
                    <option value="Konsultasi Pra-Sunat / Aftercare">
                      Konsultasi Pra-Sunat / Aftercare
                    </option>
                  </select>
                </div>
                <div className="rsm-bangkalan-field">
                  <label htmlFor="rsm-tanggal">Tanggal Preferensi</label>
                  <input
                    type="date"
                    id="rsm-tanggal"
                    value={tanggal}
                    onChange={(e) => setTanggal(e.target.value)}
                  />
                </div>
              </div>

              <div className="rsm-bangkalan-field">
                <label htmlFor="rsm-catatan">Catatan Tambahan (Opsional)</label>
                <textarea
                  id="rsm-catatan"
                  rows={3}
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  placeholder="Misal: ingin tanya metode yang cocok, kondisi anak gemuk/ABK, atau jam kunjungan"
                />
              </div>

              {formError && (
                <p className="rsm-bangkalan-error" role="alert">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="rsm-bangkalan-btn rsm-bangkalan-btn-wa rsm-bangkalan-btn-lg rsm-bangkalan-btn-block"
              >
                Kirim Booking via WhatsApp
              </button>

              {fallbackUrl && (
                <p className="rsm-bangkalan-fallback">
                  Jika WhatsApp tidak terbuka otomatis,{' '}
                  <a href={fallbackUrl} target="_blank" rel="noopener noreferrer">
                    klik di sini untuk melanjutkan chat
                  </a>
                  .
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* 12. PENUTUP INTERNAL LINK & DISCLAIMER MEDIS */}
      <aside className="rsm-bangkalan-closing" aria-label="Informasi Tambahan &amp; Disclaimer Medis">
        <div className="rsm-bangkalan-container rsm-bangkalan-closing-grid">
          <div>
            <h2 className="rsm-bangkalan-closing-title">{loc.clinicName}</h2>
            <p>
              {loc.fullAddress} · {loc.openingHoursLabel} · WhatsApp:{' '}
              {WHATSAPP_CONFIG.displayNumber}
            </p>
          </div>
          <div className="rsm-bangkalan-closing-links">
            <a href="/index.html">Beranda</a>
            <a href="/layanan.html">Semua Layanan</a>
            <a href="/fasilitas.html">Fasilitas Klinik</a>
            <a href="/edukasi/perawatan-pasca-sunat/">Artikel Perawatan Pasca-Sunat</a>
            <a
              href="/blog"
              onClick={(e) => handleInternalRoute(e, '/blog')}
            >
              Blog Edukasi
            </a>
          </div>
        </div>
        <div className="rsm-bangkalan-container rsm-bangkalan-disclaimer">
          <p>
            <strong>Disclaimer Medis:</strong> Informasi pada halaman ini bersifat edukatif umum dan
            tidak menggantikan pemeriksaan medis langsung oleh dokter. Keputusan metode tindakan
            ditentukan setelah evaluasi kondisi pasien.{' '}
            <strong>Privasi:</strong> Data pada formulir dikirim langsung ke WhatsApp resmi klinik
            hanya untuk keperluan penjadwalan dan konsultasi.
          </p>
        </div>
      </aside>

      {/* Sticky CTA WhatsApp Khusus Mobile */}
      {showStickyMobile && (
        <div className="rsm-bangkalan-sticky-mobile">
          <a
            href={buildWhatsAppLink(
              'Halo Sunat Nano Bangkalan, saya ingin booking sunat modern di Bangkalan.'
            )}
            className="rsm-bangkalan-btn rsm-bangkalan-btn-wa rsm-bangkalan-btn-block"
            target="_blank"
            rel="noopener noreferrer"
          >
            Booking / Konsultasi WhatsApp
          </a>
        </div>
      )}
    </div>
  );
};
