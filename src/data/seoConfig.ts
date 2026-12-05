export type SeoPageId =
  | 'beranda'
  | 'metode'
  | 'layanan'
  | 'galeri'
  | 'fasilitas'
  | 'cabang'
  | 'edukasi'
  | 'kontak';

export const SEO_SITE = {
  brandName: 'Sunat Nano Circumcision',
  shortName: 'Sunat Nano',
  domain: 'https://sunatnano.com',
  locale: 'id_ID',
  language: 'id',
  phoneInternational: '+62-852-3695-9788',
  phoneDisplay: '0852-3695-9788',
  whatsappNumber: '6285236959788',
  email: 'halo@sunatnano.id',
  openingHours: 'Mo-Su 08:00-20:00',
  openingHoursLabel: 'Setiap Hari · 08.00 – 20.00 WIB',
  logoUrl: 'https://sunatnano.com/assets/aistudio/WhatsApp_Image_2026-07-15_at_14.33.22_7ea65c16.jpeg',
  defaultOgImage: 'https://sunatnano.com/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.27.24_1__cbf582e6.jpeg',
  defaultOgImageAlt: 'Suasana ramah anak Klinik Sunat Nano Circumcision',
  sameAs: ['https://www.instagram.com/sunat_nano_circumcision/'],
  priceRange: 'Rp 1.600.000 - Rp 3.500.000',
  primaryAreasServed: [
    'Bangkalan',
    'Sampang',
    'Pamekasan',
    'Sumenep',
    'Madura',
    'Surabaya',
    'Sidoarjo',
  ],
} as const;

export interface PageSeoMeta {
  id: SeoPageId;
  path: string;
  canonicalUrl: string;
  primaryKeyword: string;
  title: string;
  description: string;
  h1: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  breadcrumbName: string;
  robots: string;
}

const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export const PAGE_SEO_META: Record<SeoPageId, PageSeoMeta> = {
  beranda: {
    id: 'beranda',
    path: '/',
    canonicalUrl: `${SEO_SITE.domain}/`,
    primaryKeyword: 'klinik sunat modern madura surabaya sidoarjo',
    title: 'Sunat Nano — Sunat Modern Madura, Surabaya & Sidoarjo',
    description:
      'Klinik sunat modern Sunat Nano di Bangkalan, Surabaya & Sidoarjo. Bius tanpa jarum, metode Bipolar & Nano Klemp tanpa jahitan. Reservasi mudah!',
    h1: 'Sunat Modern, Anak Senang, Orang Tua Tenang.',
    ogType: 'website',
    ogImage: SEO_SITE.defaultOgImage,
    ogImageAlt: 'Area bermain ramah anak Klinik Sunat Nano Circumcision',
    breadcrumbName: 'Beranda',
    robots: DEFAULT_ROBOTS,
  },
  metode: {
    id: 'metode',
    path: '/metode.html',
    canonicalUrl: `${SEO_SITE.domain}/metode.html`,
    primaryKeyword: 'metode sunat bipolar dan nano klemp',
    title: 'Metode Sunat Bipolar & Nano Klemp Modern | Sunat Nano',
    description:
      'Pelajari metode sunat modern Glans Pro Bipolar Pen Sealer & Nano Klemp tanpa jahitan, bius tanpa jarum, serta estimasi biaya resmi Sunat Nano.',
    h1: 'Metode Sunat Nano',
    ogType: 'website',
    ogImage: `${SEO_SITE.domain}/assets/aistudio/Pricelist_lengkap_2c1365d3.jpg`,
    ogImageAlt: 'Daftar metode dan paket harga resmi Sunat Nano Circumcision',
    breadcrumbName: 'Metode',
    robots: DEFAULT_ROBOTS,
  },
  layanan: {
    id: 'layanan',
    path: '/layanan.html',
    canonicalUrl: `${SEO_SITE.domain}/layanan.html`,
    primaryKeyword: 'layanan sunat anak bayi dewasa home visit',
    title: 'Layanan Sunat Bayi, Anak, Dewasa & Home Visit | Sunat Nano',
    description:
      'Layanan sunat lengkap untuk bayi, anak reguler, anak gemuk, ABK, remaja, dewasa, revisi, dan Home Visit di Bangkalan, Surabaya, dan Sidoarjo.',
    h1: 'Layanan Kami',
    ogType: 'website',
    ogImage: SEO_SITE.defaultOgImage,
    ogImageAlt: 'Layanan sunat ramah anak semua usia di Sunat Nano',
    breadcrumbName: 'Layanan',
    robots: DEFAULT_ROBOTS,
  },
  galeri: {
    id: 'galeri',
    path: '/galeri.html',
    canonicalUrl: `${SEO_SITE.domain}/galeri.html`,
    primaryKeyword: 'galeri sunat ramah anak sunat nano',
    title: 'Galeri Momen Ceria Sunat Anak & Keluarga | Sunat Nano',
    description:
      'Lihat dokumentasi keceriaan anak dan keluarga di Sunat Nano. Suasana tindakan santai, boleh main game, dan gratis hadiah mobil remote control.',
    h1: 'Galeri Keceriaan',
    ogType: 'website',
    ogImage: `${SEO_SITE.domain}/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.27.23_66b9f533.jpeg`,
    ogImageAlt: 'Ruang tunggu ceria dan galeri momen pasien Sunat Nano',
    breadcrumbName: 'Galeri',
    robots: DEFAULT_ROBOTS,
  },
  fasilitas: {
    id: 'fasilitas',
    path: '/fasilitas.html',
    canonicalUrl: `${SEO_SITE.domain}/fasilitas.html`,
    primaryKeyword: 'fasilitas klinik sunat ramah anak steril',
    title: 'Fasilitas Klinik Sunat Ramah Anak & Steril | Sunat Nano',
    description:
      'Jelajahi fasilitas ramah anak Sunat Nano: playground mandi bola, ruang tunggu ber-AC, ruang laktasi privat, resepsionis ramah, dan standar steril.',
    h1: 'Fasilitas Modern Sunat Nano',
    ogType: 'website',
    ogImage: `${SEO_SITE.domain}/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.27.24_1__cbf582e6.jpeg`,
    ogImageAlt: 'Playground dan fasilitas modern steril Klinik Sunat Nano',
    breadcrumbName: 'Fasilitas',
    robots: DEFAULT_ROBOTS,
  },
  cabang: {
    id: 'cabang',
    path: '/cabang.html',
    canonicalUrl: `${SEO_SITE.domain}/cabang.html`,
    primaryKeyword: 'alamat cabang sunat nano bangkalan surabaya sidoarjo',
    title: 'Cabang Sunat Nano Bangkalan, Surabaya & Sidoarjo | Maps',
    description:
      'Temukan alamat lengkap, nomor WhatsApp, jam buka, ulasan Google Maps, dan rute resmi Klinik Sunat Nano di Bangkalan, Surabaya, dan Sidoarjo.',
    h1: 'Cabang & Lokasi Klinik',
    ogType: 'website',
    ogImage: `${SEO_SITE.domain}/assets/aistudio/bangkalan_7a4e7efa.jpg`,
    ogImageAlt: 'Tampak depan gedung Klinik Sunat Nano Circumcision Bangkalan',
    breadcrumbName: 'Cabang',
    robots: DEFAULT_ROBOTS,
  },
  edukasi: {
    id: 'edukasi',
    path: '/edukasi.html',
    canonicalUrl: `${SEO_SITE.domain}/edukasi.html`,
    primaryKeyword: 'edukasi persiapan dan perawatan sunat anak',
    title: 'Edukasi & Panduan Sunat untuk Orang Tua | Sunat Nano',
    description:
      'Panduan lengkap orang tua seputar persiapan mental anak, bius tanpa jarum, perbedaan Bipolar vs Nano Klemp, dan perawatan pasca sunat di rumah.',
    h1: 'Edukasi untuk Orang Tua',
    ogType: 'website',
    ogImage: `${SEO_SITE.domain}/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.27.24_2__2128d973.jpeg`,
    ogImageAlt: 'Resepsionis dan konsultasi edukasi orang tua di Sunat Nano',
    breadcrumbName: 'Edukasi',
    robots: DEFAULT_ROBOTS,
  },
  kontak: {
    id: 'kontak',
    path: '/kontak.html',
    canonicalUrl: `${SEO_SITE.domain}/kontak.html`,
    primaryKeyword: 'kontak reservasi sunat nano whatsapp',
    title: 'Kontak & Reservasi Jadwal Khitan Resmi | Sunat Nano',
    description:
      'Jadwalkan sunat di klinik atau layanan Home Visit Sunat Nano via formulir reservasi WhatsApp resmi 0852-3695-9788. Buka setiap hari 08.00-20.00.',
    h1: 'Kontak & Reservasi',
    ogType: 'website',
    ogImage: `${SEO_SITE.domain}/assets/aistudio/bangkalan_7a4e7efa.jpg`,
    ogImageAlt: 'Hubungi dan reservasi jadwal di Klinik Sunat Nano Circumcision',
    breadcrumbName: 'Kontak & Reservasi',
    robots: DEFAULT_ROBOTS,
  },
};

export interface SeoCategoryEntry {
  group: 'layanan' | 'lokasi' | 'edukasi';
  slug: string;
  urlPath: string;
  title: string;
  description: string;
  h1: string;
  primaryKeyword: string;
  schemaTypes: string[];
}

export const SEO_CATEGORIES: SeoCategoryEntry[] = [
  // Kategori Layanan
  {
    group: 'layanan',
    slug: 'sunat-nano-klemp',
    urlPath: '/kategori/sunat-nano-klemp/',
    title: 'Sunat Nano Klemp Tanpa Jahitan & Cepat Pulih | Sunat Nano',
    description:
      'Informasi lengkap layanan sunat Nano Klemp di Sunat Nano: bius tanpa jarum, pelindung klamp ringan, langsung bisa mandi, mulai Rp 1.600.000.',
    h1: 'Sunat Nano Klemp Modern Tanpa Jahitan',
    primaryKeyword: 'sunat nano klemp',
    schemaTypes: ['CollectionPage', 'Service', 'BreadcrumbList'],
  },
  {
    group: 'layanan',
    slug: 'sunat-bipolar',
    urlPath: '/kategori/sunat-bipolar/',
    title: 'Sunat Glans Pro Bipolar Pen Sealer Modern | Sunat Nano',
    description:
      'Layanan sunat Glans Pro Bipolar Pen Sealer di Sunat Nano: minim perdarahan, tanpa jahitan, tanpa lepas alat, bius tanpa jarum. Reservasi sekarang.',
    h1: 'Sunat Glans Pro Bipolar Pen Sealer',
    primaryKeyword: 'sunat glanpro bipolar',
    schemaTypes: ['CollectionPage', 'Service', 'BreadcrumbList'],
  },
  {
    group: 'layanan',
    slug: 'sunat-ramah-anak',
    urlPath: '/kategori/sunat-ramah-anak/',
    title: 'Sunat Ramah Anak Tanpa Jarum & Ada Playground | Sunat Nano',
    description:
      'Pengalaman sunat ramah anak di Sunat Nano: dokter sabar, bius tanpa jarum, area bermain mandi bola, boleh main game & gratis mobil remote.',
    h1: 'Sunat Ramah Anak Tanpa Rasa Takut',
    primaryKeyword: 'sunat ramah anak',
    schemaTypes: ['CollectionPage', 'Service', 'BreadcrumbList'],
  },
  // Kategori Lokasi (Surabaya, Sidoarjo & Madura)
  {
    group: 'lokasi',
    slug: 'surabaya',
    urlPath: '/lokasi/surabaya/',
    title: 'Klinik Sunat Modern Surabaya & Home Visit | Sunat Nano',
    description:
      'Klinik Sunat Nano Surabaya di Babat Jerawat, Kec. Pakal. Melayani sunat anak, bayi, dewasa, Bipolar & Nano Klemp, serta Home Visit area Surabaya.',
    h1: 'Klinik Sunat Modern Sunat Nano Surabaya',
    primaryKeyword: 'sunat modern surabaya',
    schemaTypes: ['CollectionPage', 'MedicalClinic', 'BreadcrumbList'],
  },
  {
    group: 'lokasi',
    slug: 'sidoarjo',
    urlPath: '/lokasi/sidoarjo/',
    title: 'Klinik Sunat Modern Sidoarjo & Home Visit | Sunat Nano',
    description:
      'Klinik Sunat Nano Sidoarjo di Ruko Citra Harmoni, Trosobo, Taman. Bius tanpa jarum, Bipolar & Nano Klemp tanpa jahitan, dan layanan Home Visit.',
    h1: 'Klinik Sunat Modern Sunat Nano Sidoarjo',
    primaryKeyword: 'sunat modern sidoarjo',
    schemaTypes: ['CollectionPage', 'MedicalClinic', 'BreadcrumbList'],
  },
  {
    group: 'lokasi',
    slug: 'bangkalan',
    urlPath: '/lokasi/bangkalan/',
    title: 'Klinik Sunat Modern Bangkalan & Home Visit | Sunat Nano',
    description:
      'Klinik Sunat Nano Bangkalan di Ruko Khayangan, Burneh. Melayani sunat anak, bayi, dewasa, Bipolar & Nano Klemp, serta Home Visit area Bangkalan.',
    h1: 'Klinik Sunat Modern Sunat Nano Bangkalan',
    primaryKeyword: 'sunat modern bangkalan',
    schemaTypes: ['CollectionPage', 'MedicalClinic', 'BreadcrumbList'],
  },
  {
    group: 'lokasi',
    slug: 'sampang',
    urlPath: '/lokasi/sampang/',
    title: 'Layanan Sunat Modern Sampang & Home Visit | Sunat Nano',
    description:
      'Sunat modern untuk keluarga di Sampang, Madura: layanan Home Visit ke rumah atau kunjungan ke Klinik Sunat Nano Bangkalan. Bius tanpa jarum.',
    h1: 'Layanan Sunat Modern Area Sampang, Madura',
    primaryKeyword: 'sunat modern sampang',
    schemaTypes: ['CollectionPage', 'Service', 'BreadcrumbList'],
  },
  {
    group: 'lokasi',
    slug: 'pamekasan',
    urlPath: '/lokasi/pamekasan/',
    title: 'Layanan Sunat Modern Pamekasan & Home Visit | Sunat Nano',
    description:
      'Sunat modern area Pamekasan, Madura bersama tim dokter Sunat Nano. Metode Bipolar & Nano Klemp tanpa jahitan via Home Visit atau klinik Bangkalan.',
    h1: 'Layanan Sunat Modern Area Pamekasan, Madura',
    primaryKeyword: 'sunat modern pamekasan',
    schemaTypes: ['CollectionPage', 'Service', 'BreadcrumbList'],
  },
  {
    group: 'lokasi',
    slug: 'sumenep',
    urlPath: '/lokasi/sumenep/',
    title: 'Layanan Sunat Modern Sumenep & Home Visit | Sunat Nano',
    description:
      'Pilihan sunat modern ramah anak untuk wilayah Sumenep, Madura. Tersedia konsultasi jadwal Home Visit atau kunjungan ke Klinik Sunat Nano Bangkalan.',
    h1: 'Layanan Sunat Modern Area Sumenep, Madura',
    primaryKeyword: 'sunat modern sumenep',
    schemaTypes: ['CollectionPage', 'Service', 'BreadcrumbList'],
  },
  // Kategori Edukasi
  {
    group: 'edukasi',
    slug: 'persiapan-sunat',
    urlPath: '/edukasi/persiapan-sunat/',
    title: 'Panduan Persiapan Mental Anak Sebelum Sunat | Sunat Nano',
    description:
      'Tips praktis bagi orang tua mempersiapkan mental dan fisik anak sebelum sunat agar tenang, tidak takut jarum, dan siap menjalani khitan modern.',
    h1: 'Persiapan Anak Sebelum Sunat',
    primaryKeyword: 'persiapan mental anak sebelum sunat',
    schemaTypes: ['CollectionPage', 'Article', 'BreadcrumbList'],
  },
  {
    group: 'edukasi',
    slug: 'perawatan-pasca-sunat',
    urlPath: '/edukasi/perawatan-pasca-sunat/',
    title: 'Panduan Perawatan Pasca Sunat di Rumah | Sunat Nano',
    description:
      'Langkah perawatan luka pasca sunat tanpa jahitan (Bipolar & Nano Klemp) di rumah agar cepat kering, nyaman, dan anak lekas kembali aktif.',
    h1: 'Perawatan Pasca Sunat Tanpa Jahitan',
    primaryKeyword: 'perawatan pasca sunat di rumah',
    schemaTypes: ['CollectionPage', 'Article', 'BreadcrumbList'],
  },
  {
    group: 'edukasi',
    slug: 'faq-orang-tua',
    urlPath: '/edukasi/faq-orang-tua/',
    title: 'FAQ Orang Tua Seputar Sunat Modern Anak | Sunat Nano',
    description:
      'Jawaban pertanyaan umum orang tua tentang rasa nyeri bius tanpa jarum, lama pemulihan, usia ideal sunat, metode Bipolar vs Klemp & hadiah RC car.',
    h1: 'FAQ Orang Tua Seputar Sunat Nano',
    primaryKeyword: 'faq sunat anak modern',
    schemaTypes: ['CollectionPage', 'FAQPage', 'BreadcrumbList'],
  },
];
