export type LocationSlug = 'sunat-bangkalan' | 'sunat-surabaya' | 'sunat-sidoarjo';

export interface LocationPageData {
  slug: LocationSlug;
  routePath: string;
  cityName: string;
  regionLabel: string;
  clinicName: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  subtitle: string;
  introParagraphs: string[];
  streetAddress: string;
  postalCode: string;
  fullAddress: string;
  phoneDisplay: string;
  phoneInternational: string;
  whatsappNumber: string;
  whatsappPrefill: string;
  openingHoursLabel: string;
  openingHoursSchema: string;
  image: string;
  imageAlt: string;
  mapEmbedUrl: string;
  mapDirectUrl: string;
  coverageAreas: string[];
  highlights: string[];
}

export const LOCATION_PAGES: Record<LocationSlug, LocationPageData> = {
  'sunat-bangkalan': {
    slug: 'sunat-bangkalan',
    routePath: '/sunat-bangkalan',
    cityName: 'Bangkalan',
    regionLabel: 'Madura, Jawa Timur',
    clinicName: 'Sunat Nano Circumcision Bangkalan',
    seoTitle: 'Rumah Sunat Modern Bangkalan | Sunat Anak & Dewasa Aman',
    seoDescription:
      'Rumah sunat modern Bangkalan untuk anak & dewasa. Alat steril, nyaman, didampingi tenaga medis, harga transparan. Booking konsultasi via WhatsApp.',
    h1: 'Rumah Sunat Modern Bangkalan untuk Anak & Dewasa',
    subtitle: 'Klinik Khitan Ramah Anak, Tanpa Jarum Suntik & Tanpa Jahitan di Madura',
    introParagraphs: [
      'Sunat Nano Circumcision Bangkalan hadir sebagai pusat layanan sunat modern dan ramah anak di kawasan Ruko Khayangan, Burneh, Bangkalan. Kami membantu Ayah dan Bunda di seluruh Madura (Bangkalan, Sampang, Pamekasan, hingga Sumenep) memberikan pengalaman khitan yang aman, tenang, dan minim trauma.',
      'Dengan teknologi bius tanpa jarum suntik serta pilihan metode Glans Pro Bipolar Pen Sealer dan Nano Klemp tanpa jahitan, proses tindakan inti hanya berlangsung sekitar 10–20 menit. Anak tetap bisa ditemani orang tua, bermain game, menikmati area playground, dan membawa pulang hadiah langsung Mobil Remote gratis.',
    ],
    streetAddress: 'Ruko Khayangan, Jl. Halim Perdana Kusuma, Manggisan, Burneh',
    postalCode: '69121',
    fullAddress:
      'Ruko Khayangan, Jl. Halim Perdana Kusuma, Manggisan, Burneh, Kec. Burneh, Kabupaten Bangkalan, Madura, Jawa Timur 69121',
    phoneDisplay: '0852-3695-9788',
    phoneInternational: '+62-852-3695-9788',
    whatsappNumber: '6285236959788',
    whatsappPrefill:
      'Halo Sunat Nano, saya ingin konsultasi & reservasi jadwal sunat untuk cabang Bangkalan.',
    openingHoursLabel: 'Setiap Hari · 08.00 – 20.00 WIB',
    openingHoursSchema: 'Mo-Su 08:00-20:00',
    image: '/assets/aistudio/bangkalan_7a4e7efa.jpg',
    imageAlt: 'Gedung Klinik Sunat Nano Circumcision Cabang Bangkalan di Ruko Khayangan Burneh',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Sunat+Nano+Circumcision+Bangkalan+Ruko+Khayangan+Burneh&t=&z=15&ie=UTF8&iwloc=&output=embed',
    mapDirectUrl:
      'https://www.google.com/maps/search/?api=1&query=Sunat+Nano+Circumcision+Bangkalan+Ruko+Khayangan+Jl.+Halim+Perdana+Kusuma+Burneh+69121',
    coverageAreas: ['Bangkalan Kota', 'Burneh', 'Socah', 'Kamal', 'Sampang', 'Pamekasan', 'Sumenep'],
    highlights: [
      'Lokasi strategis di Ruko Khayangan, Burneh dengan akses parkir mudah',
      'Dilengkapi area bermain anak (playground) & ruang tunggu nyaman ber-AC',
      'Melayani sunat bayi, anak reguler, anak gemuk, ABK, remaja, dewasa & Home Visit',
      'Gratis hadiah langsung Mobil Remote & sertifikat keberanian',
    ],
  },
  'sunat-surabaya': {
    slug: 'sunat-surabaya',
    routePath: '/sunat-surabaya',
    cityName: 'Surabaya',
    regionLabel: 'Jawa Timur',
    clinicName: 'Sunat Nano Circumcision Surabaya',
    seoTitle: 'Layanan Sunat Modern di Surabaya | Sunat Nano',
    seoDescription:
      'Klinik sunat modern di Surabaya (Babat Jerawat, Pakal). Bius tanpa jarum, Glans Pro Bipolar & Nano Klemp tanpa jahitan, melayani klinik & Home Visit.',
    h1: 'Layanan Sunat Modern di Surabaya',
    subtitle: 'Sunat Nyaman Tanpa Jarum Suntik untuk Keluarga di Seluruh Area Surabaya',
    introParagraphs: [
      'Bagi orang tua yang mencari klinik sunat modern di Surabaya, Sunat Nano Circumcision Cabang Surabaya berlokasi di Babat Jerawat, Kec. Pakal dan melayani pasien dari Surabaya Barat, Timur, Selatan, Utara, hingga Pusat.',
      'Tim medis kami berpengalaman menangani sunat bayi, anak reguler, anak gemuk tanpa harus diet ketat terlebih dahulu, anak berkebutuhan khusus (ABK), hingga remaja dan dewasa. Tersedia metode unggulan Glans Pro Bipolar Pen Sealer dan Nano Klemp yang praktis, minim perdarahan, serta layanan Home Visit langsung ke rumah Anda.',
    ],
    streetAddress: 'PJWF+5GF, Babat Jerawat, Kec. Pakal',
    postalCode: '60196',
    fullAddress: 'PJWF+5GF, Babat Jerawat, Kec. Pakal, Surabaya, Jawa Timur 60196',
    phoneDisplay: '0852-3695-9788',
    phoneInternational: '+62-852-3695-9788',
    whatsappNumber: '6285236959788',
    whatsappPrefill:
      'Halo Sunat Nano, saya ingin konsultasi & reservasi jadwal sunat untuk cabang Surabaya.',
    openingHoursLabel: 'Setiap Hari · 08.00 – 20.00 WIB',
    openingHoursSchema: 'Mo-Su 08:00-20:00',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.26.26_5597b2e2.jpeg',
    imageAlt: 'Gedung Klinik Sunat Nano Circumcision Cabang Surabaya di Babat Jerawat Pakal',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Sunat+Nano+Circumcision+Surabaya+Babat+Jerawat+Pakal&t=&z=15&ie=UTF8&iwloc=&output=embed',
    mapDirectUrl:
      'https://www.google.com/maps/search/?api=1&query=Sunat+Nano+Circumcision+Surabaya+Babat+Jerawat+Kec.+Pakal+Surabaya+60196',
    coverageAreas: [
      'Surabaya Barat (Pakal, Benowo, Citraland)',
      'Surabaya Pusat',
      'Surabaya Timur',
      'Surabaya Selatan',
      'Surabaya Utara',
      'Perbatasan Gresik',
    ],
    highlights: [
      'Bius tanpa jarum suntik yang ramah bagi anak yang takut disuntik',
      'Metode tanpa jahitan: anak cepat beraktivitas dalam 1–3 hari',
      'Tersedia layanan Home Visit steril ke seluruh wilayah Surabaya',
      'Pendampingan perawatan pasca sunat langsung via WhatsApp',
    ],
  },
  'sunat-sidoarjo': {
    slug: 'sunat-sidoarjo',
    routePath: '/sunat-sidoarjo',
    cityName: 'Sidoarjo',
    regionLabel: 'Jawa Timur',
    clinicName: 'Sunat Nano Circumcision Sidoarjo',
    seoTitle: 'Layanan Sunat Modern di Sidoarjo | Sunat Nano',
    seoDescription:
      'Klinik sunat modern di Sidoarjo (Ruko Citra Harmoni, Trosobo, Taman). Bius tanpa jarum, Bipolar & Nano Klemp tanpa jahitan, serta layanan Home Visit.',
    h1: 'Layanan Sunat Modern di Sidoarjo',
    subtitle: 'Klinik Khitan Modern & Ramah Anak di Kawasan Citra Harmoni, Taman, Sidoarjo',
    introParagraphs: [
      'Sunat Nano Circumcision Cabang Sidoarjo hadir di kawasan strategis Ruko Citra Harmoni, Trosobo, Kec. Taman untuk memudahkan akses keluarga dari Sidoarjo Kota, Taman, Waru, Gedangan, Candi, hingga Sepanjang dan Krian.',
      'Setiap tindakan mengutamakan kenyamanan buah hati dan standar sterilitas medis tinggi. Orang tua dapat memilih paket Nano Klemp (mulai Rp 1.600.000) atau Glans Pro Bipolar Pen Sealer (mulai Rp 2.400.000) tanpa jahitan dan tanpa rasa takut jarum suntik.',
    ],
    streetAddress: 'Ruko, Jl. Citra Harmoni Jalan Kletek No.19 Blok TA, Troboso, Trosobo, Kec. Taman',
    postalCode: '61257',
    fullAddress:
      'Ruko, Jl. Citra Harmoni Jalan Kletek No.19 Blok TA, Troboso, Trosobo, Kec. Taman, Kabupaten Sidoarjo, Jawa Timur 61257',
    phoneDisplay: '0852-3695-9788',
    phoneInternational: '+62-852-3695-9788',
    whatsappNumber: '6285236959788',
    whatsappPrefill:
      'Halo Sunat Nano, saya ingin konsultasi & reservasi jadwal sunat untuk cabang Sidoarjo.',
    openingHoursLabel: 'Setiap Hari · 08.00 – 20.00 WIB',
    openingHoursSchema: 'Mo-Su 08:00-20:00',
    image: '/assets/aistudio/sidoarjo_841081e4.jpg',
    imageAlt: 'Gedung Klinik Sunat Nano Circumcision Cabang Sidoarjo di Ruko Citra Harmoni Taman',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Sunat+Nano+Circumcision+Sidoarjo+Citra+Harmoni+Kletek+Taman&t=&z=15&ie=UTF8&iwloc=&output=embed',
    mapDirectUrl:
      'https://www.google.com/maps/search/?api=1&query=Sunat+Nano+Circumcision+Sidoarjo+Citra+Harmoni+Jalan+Kletek+No.19+Taman+Sidoarjo+61257',
    coverageAreas: ['Taman', 'Waru', 'Gedangan', 'Sidoarjo Kota', 'Candi', 'Sepanjang', 'Krian'],
    highlights: [
      'Berlokasi di Ruko Citra Harmoni yang nyaman, aman, dan mudah dijangkau',
      'Ruang tindakan steril dengan suasana ceria khusus anak',
      'Pilihan metode Glans Pro Bipolar (tanpa lepas alat) & Nano Klemp',
      'Gratis hadiah Mobil Remote & sertifikat keberanian setelah sunat',
    ],
  },
};

export const LOCATION_PAGE_LIST: LocationPageData[] = [
  LOCATION_PAGES['sunat-bangkalan'],
  LOCATION_PAGES['sunat-surabaya'],
  LOCATION_PAGES['sunat-sidoarjo'],
];
