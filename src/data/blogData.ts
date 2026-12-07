export interface BlogSection {
  heading: string;
  subheadings?: Array<{
    title: string;
    paragraphs: string[];
  }>;
  paragraphs?: string[];
  bullets?: string[];
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  datePublished: string; // ISO YYYY-MM-DD
  dateLabel: string;
  readTime: string;
  category: string;
  cityTag: string;
  relatedLocationPath: string;
  relatedLocationLabel: string;
  author: string;
  thumbnail: string;
  thumbnailAlt: string;
  excerpt: string;
  intro: string;
  sections: BlogSection[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'persiapan-sunat-surabaya',
    slug: 'persiapan-sunat-anak-di-surabaya',
    title: 'Persiapan Sunat Anak di Surabaya: Panduan Orang Tua',
    seoTitle: 'Persiapan Sunat Anak di Surabaya: Panduan Orang Tua | Sunat Nano',
    seoDescription:
      'Panduan lengkap orang tua di Surabaya untuk mempersiapkan mental, fisik, dan pemilihan metode sunat modern tanpa jarum agar anak tenang dan nyaman.',
    datePublished: '2026-12-06',
    dateLabel: '6 Desember 2026',
    readTime: '5 menit baca',
    category: 'Panduan Orang Tua',
    cityTag: 'Surabaya',
    relatedLocationPath: '/sunat-surabaya',
    relatedLocationLabel: 'Klinik Sunat Nano Surabaya',
    author: 'Tim Medis Sunat Nano Circumcision',
    thumbnail: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.27.24_1__cbf582e6.jpeg',
    thumbnailAlt: 'Suasana ramah anak di area bermain Klinik Sunat Nano sebelum tindakan khitan',
    excerpt:
      'Simak langkah praktis mempersiapkan mental dan fisik buah hati sebelum menjalani sunat modern di Surabaya agar bebas rasa takut dan cepat pulih.',
    intro:
      'Bagi banyak orang tua di Surabaya, merencanakan momen sunat buah hati sering menimbulkan rasa khawatir—mulai dari takut anak menangis melihat jarum suntik hingga bingung menentukan jadwal di tengah kesibukan sekolah. Kabar baiknya, dengan persiapan mental yang tepat dan metode khitan modern tanpa jarum, sunat kini bisa menjadi pengalaman yang menyenangkan.',
    sections: [
      {
        heading: '1. Persiapan Mental: Bangun Cerita Positif Sejak Awal',
        paragraphs: [
          'Rasa takut anak biasanya muncul bukan dari proses sunatnya sendiri, melainkan dari cerita yang kurang tepat atau kata-kata yang terdengar menakutkan. Mulailah berdiskusi dengan bahasa ringan 1 hingga 2 minggu sebelum jadwal.',
        ],
        bullets: [
          'Hindari memakai kata "suntik", "potong", atau menakut-nakuti anak saat bercanda.',
          'Jelaskan bahwa di Sunat Nano Surabaya digunakan bius tanpa jarum suntik yang terasa seperti sentuhan ringan.',
          'Sampaikan bahwa Ayah atau Bunda akan selalu mendampingi di sampingnya selama proses berlangsung.',
          'Izinkan anak memilih tontonan favorit atau membawa mainan kesayangan saat hari tindakan.',
        ],
      },
      {
        heading: '2. Persiapan Fisik Sehari Sebelum dan di Hari H',
        subheadings: [
          {
            title: 'Malam Sebelum Sunat',
            paragraphs: [
              'Pastikan anak tidur cukup (8–10 jam) agar suasana hatinya stabil di pagi hari. Hindari aktivitas fisik yang terlalu melelahkan atau begadang.',
            ],
          },
          {
            title: 'Pagi Hari Menjelang Tindakan',
            paragraphs: [
              'Mandikan anak dengan bersih, terutama area kelamin, lalu berikan sarapan atau makan secukupnya sekitar 1–2 jam sebelum tindakan agar anak tidak lemas. Pakaikan baju dan celana longgar yang mudah dilepas.',
            ],
          },
        ],
        image: {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.26.26_5597b2e2.jpeg',
          alt: 'Tampak depan Klinik Sunat Nano Circumcision Cabang Surabaya di Babat Jerawat Pakal',
          caption: 'Klinik Sunat Nano Cabang Surabaya di Babat Jerawat, Kec. Pakal siap menyambut keluarga Anda.',
        },
      },
      {
        heading: '3. Memilih Lokasi Klinik atau Layanan Home Visit di Surabaya',
        paragraphs: [
          'Orang tua dapat menyesuaikan kenyamanan anak antara datang langsung ke Klinik Sunat Nano Surabaya (PJWF+5GF, Babat Jerawat, Kec. Pakal) atau memilih layanan Home Visit jika anak lebih rileks berada di rumah sendiri.',
          'Tindakan inti biasanya berjalan singkat sekitar 10–20 menit saja, sehingga total waktu kunjungan (termasuk pemeriksaan dokter dan edukasi perawatan) cukup sekitar 45 menit.',
        ],
      },
      {
        heading: '4. Hal yang Perlu Diinformasikan ke Dokter',
        bullets: [
          'Riwayat alergi obat atau makanan tertentu.',
          'Kondisi kesehatan terkini (apakah anak sedang demam, flu berat, atau batuk).',
          'Kondisi khusus seperti anak gemuk atau anak berkebutuhan khusus (ABK) agar tim medis menyiapkan pendekatan paling nyaman.',
        ],
      },
    ],
  },
  {
    id: 'keunggulan-nano-klemp-bangkalan',
    slug: 'keunggulan-metode-sunat-nano-klemp-bangkalan',
    title: 'Keunggulan Metode Sunat Nano Klemp untuk Anak di Bangkalan',
    seoTitle: 'Keunggulan Metode Sunat Nano Klemp di Bangkalan | Sunat Nano',
    seoDescription:
      'Kenali keunggulan metode sunat Nano Klemp tanpa jahitan di Sunat Nano Bangkalan: bius tanpa jarum, langsung bisa mandi, minim nyeri, dan cepat pulih.',
    datePublished: '2026-12-04',
    dateLabel: '4 Desember 2026',
    readTime: '4 menit baca',
    category: 'Metode Modern',
    cityTag: 'Bangkalan',
    relatedLocationPath: '/sunat-bangkalan',
    relatedLocationLabel: 'Klinik Sunat Nano Bangkalan',
    author: 'Tim Medis Sunat Nano Circumcision',
    thumbnail: '/assets/aistudio/Pricelist_lengkap_2c1365d3.jpg',
    thumbnailAlt: 'Informasi metode sunat modern Nano Klemp dan Bipolar di Sunat Nano Circumcision',
    excerpt:
      'Mengapa banyak orang tua di Bangkalan & Madura memilih metode Nano Klemp? Pelajari cara kerja, estimasi pemulihan, dan kenyamanannya untuk anak aktif.',
    intro:
      'Anak usia sekolah dasar di Bangkalan dan Madura umumnya sangat aktif bergerak sehingga orang tua sering mencari metode sunat yang aman, praktis, dan tidak mengharuskan anak berbaring lama. Metode Sunat Nano Klemp menjadi salah satu pilihan favorit karena menggabungkan bius tanpa jarum dan pelindung klamp ringan tanpa jahitan konvensional.',
    sections: [
      {
        heading: 'Apa Itu Metode Sunat Nano Klemp?',
        paragraphs: [
          'Sunat Nano Klemp adalah teknik khitan modern yang menggunakan tabung pelindung steril berukuran presisi dan sangat ringan. Karena prosesnya tidak memakai jahitan benang maupun perban tebal, risiko luka tersenggol celana saat anak bergerak menjadi jauh lebih kecil.',
        ],
      },
      {
        heading: 'Keunggulan Utama Sunat Nano Klemp',
        bullets: [
          'Tanpa jarum suntik: menggunakan teknologi bius modern yang meminimalkan rasa cemas anak.',
          'Tanpa jahitan & minim perdarahan: hasil lebih rapi serta tidak perlu prosedur cabut benang.',
          'Pelindung klamp ringan: anak lebih nyaman memakai celana longgar dan beraktivitas ringan di rumah dalam 1–3 hari.',
          'Praktis dirawat di rumah: orang tua mendapat panduan perawatan lengkap dan pendampingan via WhatsApp.',
          'Tersedia untuk berbagai kategori pasien: anak reguler, anak gemuk, hingga anak berkebutuhan khusus (ABK).',
        ],
        image: {
          src: '/assets/aistudio/bangkalan_7a4e7efa.jpg',
          alt: 'Gedung Klinik Sunat Nano Circumcision Cabang Bangkalan di Ruko Khayangan Burneh',
          caption: 'Sunat Nano Bangkalan di Ruko Khayangan, Jl. Halim Perdana Kusuma, Burneh.',
        },
      },
      {
        heading: 'Pilihan Paket Nano Klemp & Perbandingannya',
        subheadings: [
          {
            title: 'Nano Klamp REG & VIP',
            paragraphs: [
              'Di Sunat Nano Bangkalan, paket Nano Klamp REG tersedia mulai Rp 1.600.000 (Reguler) dan Nano Klamp VIP mulai Rp 1.900.000 dengan pendampingan perawatan lebih lengkap. Keduanya sudah termasuk hadiah langsung Mobil Remote dan sertifikat keberanian.',
            ],
          },
          {
            title: 'Bagaimana Jika Ingin Tanpa Lepas Alat?',
            paragraphs: [
              'Jika keluarga menginginkan metode tanpa ada alat yang menempel sama sekali (sangat cocok untuk pasien dari luar kota seperti Sampang, Pamekasan, atau Sumenep), dokter juga menyediakan opsi Glans Pro Bipolar Pen Sealer mulai Rp 2.400.000.',
            ],
          },
        ],
      },
      {
        heading: 'Kapan Waktu Terbaik Konsultasi?',
        paragraphs: [
          'Ayah dan Bunda dapat melakukan konsultasi gratis terlebih dahulu melalui WhatsApp resmi 0852-3695-9788 atau datang langsung ke Klinik Sunat Nano Bangkalan di Ruko Khayangan, Burneh (buka setiap hari 08.00 – 20.00 WIB). Dokter akan merekomendasikan metode paling aman sesuai usia dan kondisi anatomis buah hati.',
        ],
      },
    ],
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}
