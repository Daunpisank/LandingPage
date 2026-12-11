import React, { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Baby,
  BookOpen,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Gift,
  HeartHandshake,
  Home,
  Images,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  User,
  Users,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import {
  ASSETS,
  BRANCH_DIRECTORY,
  CLINIC_BRANCHES,
  CORE_METHODS,
  GALLERY_PHOTOS,
  HERO_GALLERY_PHOTOS,
  METHOD_PACKAGES,
  PARENT_EDUCATION_ARTICLES,
  PATIENT_CATEGORIES,
  SERVICE_CATEGORIES,
  WHATSAPP_CONFIG,
  buildWhatsAppLink,
  type BranchDirectoryItem,
  type ClinicBranchConfig,
  type PatientCategory,
} from './data/clinicData';
import {
  BerandaMapAndReviewsSection,
  useClinicGooglePlaces,
  type BranchPlaceData,
} from './components/GoogleReviewsAndMap';
import { PricelistModal, WhatsAppModal } from './components/WhatsAppModal';
import { SeoHead } from './components/SeoHead';
import { LocationPage } from './components/LocationPage';
import { BangkalanLandingPage } from './components/BangkalanLandingPage';
import { BlogListPage } from './components/BlogListPage';
import { BlogDetailPage } from './components/BlogDetailPage';
import { LOCATION_PAGES, type LocationSlug } from './data/locationPagesData';
import { BLOG_ARTICLES } from './data/blogData';
import { SunatNanoWordmark } from './components/SunatNanoWordmark';
import { MobileBottomNav } from './components/MobileBottomNav';
import { getInitialBranchesData, isQuotaInCooldown } from './utils/placesCache';

declare const __GOOGLE_MAPS_API_KEY__: string;

const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ||
  (typeof __GOOGLE_MAPS_API_KEY__ !== 'undefined' ? __GOOGLE_MAPS_API_KEY__ : '');
const hasMapsApiKey = Boolean(GOOGLE_MAPS_API_KEY && GOOGLE_MAPS_API_KEY.trim().length > 0);

const TEASER_SERVICE_IDS = ['bayi', 'anak', 'dewasa'] as const;

const BERANDA_AUTO_GALLERY_PHOTOS = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-07-27_at_09.54.39_bb3845ee.webp',
    alt: 'Anak tenang bermain game didampingi orang tua di ruang tindakan Sunat Nano Circumcision',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-09-23_at_09.39.36_fbffa574.webp',
    alt: 'Keluarga dan anak tersenyum memegang sertifikat VIP dan hadiah mobil remote di Sunat Nano Circumcision',
  },
  {
    src: '/assets/aistudio/toy_unboxing_square_88cf19f6.webp',
    alt: 'Anak ceria unboxing hadiah mobil remote RC Sideway Car dari Sunat Nano Circumcision',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-10-01_at_15.00.44_85b1cf7f.webp',
    alt: 'Keluarga bahagia membawa pulang sertifikat dan mobil remote di Sunat Nano Circumcision',
  },
] as const;

const BERANDA_PRICING_PACKAGES = [
  {
    id: 'nano-klemp',
    title: 'Nano Klemp',
    price: 'Rp 1.900.000',
    features: [
      'Bius tanpa jarum suntik (minim nyeri & ramah anak)',
      'Pelindung klamp ringan, langsung bisa mandi & beraktivitas',
      'Tanpa jahitan, minim perdarahan & paket obat perawatan',
      'Gratis hadiah langsung Mobil Remote pilihan si kecil',
    ],
    isBestSeller: false,
    accentColor: 'text-[#489BE2]',
    buttonClass:
      'bg-[#EBF5FD] text-[#0B4F6C] border border-[#BFDBFE] hover:bg-[#489BE2] hover:text-white',
  },
  {
    id: 'glanpro-bipolar-vip',
    title: 'Glanpro Bipolar pensealer VIP',
    price: 'Rp 2.700.000',
    features: [
      'Bius tanpa jarum suntik bebas rasa cemas untuk anak',
      'Teknologi Bipolar Pen Sealer presisi dengan pemulihan tercepat',
      'Tanpa jahitan, tanpa perban & tanpa lepas alat kontrol',
      'Gratis hadiah langsung Mobil Remote & pendampingan VIP',
    ],
    isBestSeller: true,
    accentColor: 'text-[#D97706]',
    buttonClass: 'bg-[#489BE2] text-white shadow-md hover:bg-[#3182CE]',
  },
] as const;

type PageId =
  | 'beranda'
  | 'metode'
  | 'layanan'
  | 'galeri'
  | 'fasilitas'
  | 'cabang'
  | 'edukasi'
  | 'kontak';

const NAV_LINKS: Array<{ id: PageId; href: string; emoji: string; label: string }> = [
  { id: 'beranda', href: '/index.html', emoji: '🏠', label: 'Beranda' },
  { id: 'metode', href: '/metode.html', emoji: '🩺', label: 'Metode' },
  { id: 'layanan', href: '/layanan.html', emoji: '🧸', label: 'Layanan' },
  { id: 'galeri', href: '/galeri.html', emoji: '📸', label: 'Galeri' },
  { id: 'fasilitas', href: '/fasilitas.html', emoji: '🎠', label: 'Fasilitas' },
  { id: 'cabang', href: '/cabang.html', emoji: '📍', label: 'Cabang' },
  { id: 'edukasi', href: '/edukasi.html', emoji: '📖', label: 'Edukasi' },
  { id: 'kontak', href: '/kontak.html', emoji: '📞', label: 'Kontak & Reservasi' },
];

type CustomRoute =
  | { kind: 'location'; slug: LocationSlug }
  | { kind: 'blog-list' }
  | { kind: 'blog-detail'; slug: string }
  | null;

function detectCustomRoute(pathnameInput?: string): CustomRoute {
  if (typeof window === 'undefined' && !pathnameInput) return null;
  const raw = (pathnameInput ?? window.location.pathname).toLowerCase();
  const normalized = raw.length > 1 ? raw.replace(/\/+$/, '') : raw;

  if (
    normalized === '/sunat-bangkalan' ||
    normalized === '/rumah-sunat-modern-bangkalan'
  ) {
    return { kind: 'location', slug: 'sunat-bangkalan' };
  }
  if (
    normalized === '/sunat-surabaya' ||
    normalized === '/sunat-sidoarjo'
  ) {
    return { kind: 'location', slug: normalized.slice(1) as LocationSlug };
  }
  if (normalized === '/blog' || normalized === '/artikel') {
    return { kind: 'blog-list' };
  }
  if (normalized.startsWith('/blog/')) {
    const slug = decodeURIComponent(normalized.slice('/blog/'.length));
    if (slug) return { kind: 'blog-detail', slug };
  }
  if (normalized.startsWith('/artikel/')) {
    const slug = decodeURIComponent(normalized.slice('/artikel/'.length));
    if (slug) return { kind: 'blog-detail', slug };
  }
  return null;
}

function detectCurrentPage(): PageId {
  if (typeof document !== 'undefined') {
    const rootPage = document.getElementById('root')?.getAttribute('data-page');
    if (
      rootPage === 'beranda' ||
      rootPage === 'metode' ||
      rootPage === 'layanan' ||
      rootPage === 'galeri' ||
      rootPage === 'fasilitas' ||
      rootPage === 'cabang' ||
      rootPage === 'edukasi' ||
      rootPage === 'kontak'
    ) {
      return rootPage;
    }
  }
  if (typeof window !== 'undefined') {
    const pathname = window.location.pathname.toLowerCase();
    if (pathname.endsWith('metode.html') || pathname.endsWith('/metode')) return 'metode';
    if (pathname.endsWith('layanan.html') || pathname.endsWith('/layanan')) return 'layanan';
    if (pathname.endsWith('galeri.html') || pathname.endsWith('/galeri')) return 'galeri';
    if (pathname.endsWith('fasilitas.html') || pathname.endsWith('/fasilitas')) return 'fasilitas';
    if (pathname.endsWith('cabang.html') || pathname.endsWith('/cabang')) return 'cabang';
    if (pathname.endsWith('edukasi.html') || pathname.endsWith('/edukasi')) return 'edukasi';
    if (pathname.endsWith('kontak.html') || pathname.endsWith('/kontak')) return 'kontak';
  }
  return 'beranda';
}

const PlacesDataSync: React.FC<{
  onData: (data: Record<ClinicBranchConfig['id'], BranchPlaceData>) => void;
}> = ({ onData }) => {
  const branchesData = useClinicGooglePlaces(true);
  useEffect(() => {
    onData(branchesData);
  }, [branchesData, onData]);
  return null;
};

export default function App() {
  const [currentPage] = useState<PageId>(() => detectCurrentPage());
  const [customRoute, setCustomRoute] = useState<CustomRoute>(() => detectCustomRoute());
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setCustomRoute(detectCustomRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateCustomRoute = (targetPath: string) => {
    const nextRoute = detectCustomRoute(targetPath);
    if (nextRoute) {
      window.history.pushState({}, '', targetPath);
      setCustomRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.href = targetPath;
    }
  };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [waModalOpen, setWaModalOpen] = useState(false);
  const [waContextTopic, setWaContextTopic] = useState<string | null>(null);
  const [pricelistModalOpen, setPricelistModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<PatientCategory>('reguler');
  const [selectedBranchId, setSelectedBranchId] =
    useState<ClinicBranchConfig['id']>('bangkalan');
  const [branchesData, setBranchesData] =
    useState<Record<ClinicBranchConfig['id'], BranchPlaceData>>(() => getInitialBranchesData());
  const [quotaExceeded, setQuotaExceeded] = useState(() => isQuotaInCooldown());
  const [expandedMethodIds, setExpandedMethodIds] = useState<Record<string, boolean>>({});
  const [expandedPackageIds, setExpandedPackageIds] = useState<Record<string, boolean>>({});
  const [mascotError, setMascotError] = useState(false);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [activeGallerySlide, setActiveGallerySlide] = useState(0);
  const [activeLocationTab, setActiveLocationTab] =
    useState<BranchDirectoryItem['id']>('surabaya');
  const [resParentName, setResParentName] = useState('');
  const [resPatientName, setResPatientName] = useState('');
  const [resPatientAge, setResPatientAge] = useState('');
  const [resBranch, setResBranch] = useState<BranchDirectoryItem['cityLabel']>(() => {
    if (typeof window !== 'undefined') {
      const cabangParam = new URLSearchParams(window.location.search).get('cabang');
      if (cabangParam === 'Surabaya' || cabangParam === 'Sidoarjo' || cabangParam === 'Bangkalan') {
        return cabangParam;
      }
    }
    return 'Surabaya';
  });
  const [resService, setResService] = useState(() => {
    if (typeof window !== 'undefined') {
      const layananParam = new URLSearchParams(window.location.search).get('layanan')?.toLowerCase();
      if (layananParam) {
        if (layananParam.includes('klamp') || layananParam.includes('klemp')) {
          return 'Nano Klemp (Rp 1.900.000)';
        }
        if (layananParam.includes('bipolar') || layananParam.includes('vip')) {
          return 'Glanpro Bipolar pensealer VIP (Rp 2.700.000)';
        }
        if (layananParam.includes('bayi')) return 'Sunat Bayi';
        if (layananParam.includes('dewasa') || layananParam.includes('remaja')) {
          return 'Sunat Remaja & Dewasa';
        }
        if (layananParam.includes('home')) return 'Layanan Home Visit';
      }
    }
    return 'Glanpro Bipolar pensealer VIP (Rp 2.700.000)';
  });
  const [resMessage, setResMessage] = useState(() => {
    if (typeof window !== 'undefined') {
      const layananParam = new URLSearchParams(window.location.search).get('layanan');
      if (layananParam) {
        return `Saya ingin menjadwalkan reservasi untuk paket/layanan: ${layananParam}`;
      }
    }
    return '';
  });
  const [resFormError, setResFormError] = useState<string | null>(null);
  const [resSubmittedUrl, setResSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    const heroInterval = window.setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % HERO_GALLERY_PHOTOS.length);
    }, 4200);

    const galleryInterval = window.setInterval(() => {
      setActiveGallerySlide((prev) => (prev + 1) % BERANDA_AUTO_GALLERY_PHOTOS.length);
    }, 4800);

    return () => {
      window.clearInterval(heroInterval);
      window.clearInterval(galleryInterval);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const openConsultation = (topic?: string) => {
    setWaContextTopic(topic ?? null);
    setWaModalOpen(true);
    setMobileMenuOpen(false);
  };

  const toggleMethodDetail = (methodId: string) => {
    setExpandedMethodIds((prev) => ({
      ...prev,
      [methodId]: !prev[methodId],
    }));
  };

  const togglePackageFeatures = (packageId: string) => {
    setExpandedPackageIds((prev) => ({
      ...prev,
      [packageId]: !prev[packageId],
    }));
  };

  const handleReservationSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parentName = resParentName.trim();
    const patientAge = resPatientAge.trim();

    if (!parentName || !patientAge) {
      setResFormError('Mohon lengkapi Nama orang tua dan Usia pasien terlebih dahulu.');
      setResSubmittedUrl(null);
      return;
    }

    setResFormError(null);
    const lines = [
      'Halo Admin Sunat Nano, saya ingin reservasi/konsultasi jadwal sunat:',
      `- Nama Orang Tua: ${parentName}`,
      resPatientName.trim() ? `- Nama Pasien: ${resPatientName.trim()}` : null,
      `- Usia Pasien: ${patientAge}`,
      `- Pilihan Cabang: ${resBranch}`,
      `- Pilihan Layanan: ${resService}`,
      resMessage.trim() ? `- Pesan/Pertanyaan: ${resMessage.trim()}` : null,
    ].filter(Boolean);

    const waUrl = buildWhatsAppLink(lines.join('\n'));
    setResSubmittedUrl(waUrl);

    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const activeLocationBranch =
    BRANCH_DIRECTORY.find((branch) => branch.id === activeLocationTab) ?? BRANCH_DIRECTORY[0];
  const activeLocationLive = branchesData[activeLocationTab];

  const activePackages = METHOD_PACKAGES.filter((pkg) => Boolean(pkg.prices[selectedCategory]));
  const activeCategoryMeta = PATIENT_CATEGORIES.find((cat) => cat.id === selectedCategory);
  const teaserServices = TEASER_SERVICE_IDS.map((id) =>
    SERVICE_CATEGORIES.find((service) => service.id === id)
  ).filter((item): item is (typeof SERVICE_CATEGORIES)[number] => Boolean(item));

  const renderMethodIcon = (iconKey: (typeof CORE_METHODS)[number]['iconKey']) => {
    switch (iconKey) {
      case 'sealer':
        return <Zap className="h-6 w-6 text-[#489BE2]" />;
      case 'painless':
        return <ShieldCheck className="h-6 w-6 text-[#D97706]" />;
      case 'stitchfree':
        return <CheckCircle2 className="h-6 w-6 text-[#EA580C]" />;
    }
  };

  const renderServiceIcon = (iconKey: (typeof SERVICE_CATEGORIES)[number]['iconKey']) => {
    switch (iconKey) {
      case 'baby':
        return <Baby className="h-6 w-6 text-[#489BE2]" />;
      case 'child':
        return <Smile className="h-6 w-6 text-[#D97706]" />;
      case 'teen':
        return <Users className="h-6 w-6 text-[#EA580C]" />;
      case 'adult':
        return <User className="h-6 w-6 text-[#489BE2]" />;
      case 'revision':
        return <Wrench className="h-6 w-6 text-[#D97706]" />;
      case 'home':
        return <Home className="h-6 w-6 text-[#EA580C]" />;
    }
  };

  const renderBranchCardsSection = () => (
    <section
      id="cabang-terdekat"
      className="border-t border-[#E2E8F0]/80 bg-white/35 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-base font-bold text-[#16A34A]">
            Alamat &amp; Kontak Resmi Cabang
          </p>
          <h2 className="typo-h2 mt-2">
            Temukan <span className="typo-accent-word">Cabang Terdekat</span>
          </h2>
          <p className="typo-subheadline mx-auto mt-3">
            Kunjungi cabang resmi Sunat Nano Circumcision di Surabaya, Sidoarjo, atau Bangkalan
            dengan fasilitas ruang tindakan ramah anak.
          </p>
        </div>

        <div className="branches-grid mt-10">
          {BRANCH_DIRECTORY.map((branch) => {
            const liveData = branchesData[branch.id];
            const ratingValue = liveData?.rating ?? branch.fallbackRating;
            const reviewCount = liveData?.userRatingCount ?? branch.fallbackReviewCount;
            const addressText = liveData?.formattedAddress || branch.fallbackAddress;
            const mapsUrl = liveData?.googleMapsUri || branch.mapsSearchUrl;

            return (
              <article key={branch.id} className="branch-card">
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#E2E8F0]">
                    <img
                      src={branch.imageSrc}
                      alt={branch.imageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="branch-card-photo"
                    />
                  </div>

                  <div className="p-5 sm:p-6 pb-4">
                    <h3 className="font-heading text-xl font-bold leading-snug text-[#202124]">
                      {branch.clinicName}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#5F6368]">
                      Klinik Kesehatan · Sunat Anak &amp; Dewasa
                    </p>

                    {/* Rating & Ulasan Google ala Place Card dengan Logo "G" Berwarna-warni */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-sm">
                      <span className="font-bold text-[#202124] tabular-nums">
                        {ratingValue.toFixed(1)}
                      </span>
                      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="h-3.5 w-3.5 fill-[#FBBC04] text-[#FBBC04]"
                          />
                        ))}
                      </span>
                      <span className="text-[#5F6368] tabular-nums">
                        ({reviewCount}+ ulasan)
                      </span>
                      <span
                        className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#E2E8F0] bg-white shadow-2xs"
                        title="Google Maps Reviews"
                        aria-label="Google"
                      >
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
                          <path
                            fill="#4285F4"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                          />
                          <path
                            fill="#EA4335"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                          />
                        </svg>
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2.5 border-t border-[#F1F3F4] pt-3.5 text-sm text-[#3C4043]">
                      <li className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1A73E8]" />
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#3C4043] hover:text-[#1A73E8] hover:underline transition-colors"
                        >
                          {addressText}
                        </a>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Phone className="h-4 w-4 shrink-0 text-[#16A34A]" />
                        <span className="font-semibold tabular-nums">
                          {branch.whatsappDisplay}
                        </span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Clock className="h-4 w-4 shrink-0 text-[#188038]" />
                        <span>
                          <strong className="font-bold text-[#188038]">Buka</strong> ·{' '}
                          {branch.operatingHours}
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-6 pt-2">
                  <div className="branch-card-actions border-t border-[#E2E8F0] pt-4">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-bold text-[#475569] hover:border-[#94A3B8] hover:bg-[#F1F5F9] hover:text-[#0F2942] transition-colors whitespace-nowrap"
                    >
                      <MapPin className="h-4 w-4 shrink-0 text-[#64748B]" />
                      <span>Google Maps</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => openConsultation(`Konsultasi Cabang ${branch.cityLabel}`)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#22C55E] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#16A34A] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>Konsultasi</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );

  const appShell = (
    <div className="min-h-screen flex flex-col text-[#0F2942]">
      {!customRoute && <SeoHead pageId={currentPage} />}
      {/* 1. NAVBAR */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b-2 border-[#BAE6FD] shadow-[0_8px_28px_-8px_rgba(15,41,66,0.14)]'
            : 'bg-white/92 backdrop-blur-md border-b border-[#BAE6FD]/70 shadow-[0_4px_20px_-8px_rgba(15,41,66,0.08)]'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-2.5 xl:gap-4 px-4 py-3.5 xl:py-4 sm:px-6">
          {/* Zone 1: Brand Wordmark + Maskot */}
          <a
            href="/index.html"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7]"
          >
            {!mascotError ? (
              <img
                src={ASSETS.mascotLogo}
                alt="Logo Maskot Sunat Nano Circumcision"
                width={48}
                height={48}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setMascotError(true)}
                className="h-10 w-10 xl:h-12 xl:w-12 rounded-xl object-cover border border-[#BAE6FD]"
              />
            ) : (
              <span className="inline-flex h-10 w-10 xl:h-12 xl:w-12 items-center justify-center rounded-xl bg-[#0284C7] text-white font-heading font-bold text-sm">
                SN
              </span>
            )}
            <span className="flex flex-col leading-none">
              <SunatNanoWordmark className="text-lg xl:text-[26px]" />
              <span className="mt-0.5 font-heading text-[10px] xl:text-xs font-semibold tracking-wide text-[#0B4F6C]">
                sunat canggih &amp; modern
              </span>
            </span>
          </a>

          {/* Zone 2: Bar Navigasi Sejajar (Beranda, Metode, Layanan, Galeri, Cabang, Edukasi, Kontak & Reservasi) */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 rounded-full border border-[#BAE6FD] bg-[#F0F9FF] p-1 xl:p-1.5 shadow-[inset_0_1px_2px_rgba(15,41,66,0.04)]"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                customRoute?.kind === 'blog-list' || customRoute?.kind === 'blog-detail'
                  ? item.id === 'edukasi'
                  : customRoute?.kind === 'location'
                    ? item.id === 'cabang'
                    : currentPage === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  data-active={isActive ? 'true' : undefined}
                  className="nav-pill-link shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#489BE2]"
                >
                  <span className="nav-pill-icon" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openConsultation()}
              className="typo-cta hidden sm:inline-flex min-h-[42px] xl:min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#1D6FB8] px-3.5 xl:px-6 py-2 xl:py-2.5 text-[13.5px] xl:text-[15.5px] text-white shadow-md hover:bg-[#0B4F6C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D6FB8]"
            >
              <MessageCircle className="h-4 w-4 xl:h-5 xl:w-5" />
              <span>Konsultasi Gratis</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] text-[#0B4F6C] lg:hidden hover:bg-[#E0F2FE] transition-colors"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E2E8F0] bg-white px-4 py-4 shadow-lg lg:hidden">
            <nav aria-label="Navigasi Seluler" className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => {
                const isActive =
                  customRoute?.kind === 'blog-list' || customRoute?.kind === 'blog-detail'
                    ? item.id === 'edukasi'
                    : customRoute?.kind === 'location'
                      ? item.id === 'cabang'
                      : currentPage === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    data-active={isActive ? 'true' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className="nav-pill-link nav-pill-mobile text-base"
                  >
                    <span className="nav-pill-icon" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <span>{item.label}</span>
                  </a>
                );
              })}

              <button
                type="button"
                onClick={() => openConsultation()}
                className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#489BE2] px-5 py-3 text-base font-bold text-white hover:bg-[#3182CE] transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Konsultasi Gratis</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* HALAMAN 1: BERANDA (index.html) */}
        {customRoute?.kind === 'location' && customRoute.slug === 'sunat-bangkalan' && (
          <BangkalanLandingPage onNavigate={navigateCustomRoute} />
        )}
        {customRoute?.kind === 'location' && customRoute.slug !== 'sunat-bangkalan' && (
          <LocationPage
            location={LOCATION_PAGES[customRoute.slug]}
            onNavigate={navigateCustomRoute}
          />
        )}
        {customRoute?.kind === 'blog-list' && (
          <BlogListPage onNavigate={navigateCustomRoute} />
        )}
        {customRoute?.kind === 'blog-detail' && (
          <BlogDetailPage slug={customRoute.slug} onNavigate={navigateCustomRoute} />
        )}
        {!customRoute && currentPage === 'beranda' && (
          <>
            {/* HERO SECTION: FULL-BLEED BACKGROUND GAMBAR KLINIK */}
            {/* GANTI URL_GAMBAR_ANDA_DI_SINI DENGAN LINK GAMBAR BARU */}
            <section
              id="beranda"
              className="hero-fullbleed relative overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20"
            >
              <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  {/* Hero Left Copy (Menyatu langsung dengan background tanpa card box) */}
                  <div className="hero-text-open flex flex-col justify-center lg:col-span-6">
                    <div className="flex flex-col items-start gap-2.5">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-1 text-xs sm:text-sm font-bold text-[#B45309] shadow-xs">
                        <Star className="h-3.5 w-3.5 fill-[#F2B029] text-[#F97316]" />
                        <span>Pilihan Terbaik Ayah &amp; Bunda · Klinik &amp; Home Visit</span>
                      </span>

                      <SunatNanoWordmark
                        className="mt-1 text-3xl sm:text-4xl"
                        showCircumcision
                        circumcisionClassName="text-base sm:text-lg"
                      />
                    </div>

                    <h1 className="typo-h1 fade-in-up fade-delay-1 mt-4">
                      Sunat Modern,{' '}
                      <span className="hero-marker-highlight">Anak Senang</span>,{' '}
                      <span className="text-[#EA580C]">Orang Tua Tenang.</span>
                    </h1>

                    <p className="typo-subheadline fade-in-up fade-delay-2 mt-5">
                      Layanan sunat ramah anak dengan{' '}
                      <strong className="font-bold text-[#0B4F6C]">bius tanpa jarum suntik</strong>,
                      metode presisi{' '}
                      <strong className="font-bold text-[#0B4F6C]">
                        Bipolar Teknosealer &amp; Nano Klamp
                      </strong>{' '}
                      tanpa jahitan, dan ditangani dokter berpengalaman.
                    </p>

                    <p className="fade-in-up fade-delay-2 mt-3 max-w-xl text-base leading-relaxed text-[#EA580C] font-semibold">
                      Anak boleh membawa mainan favorit, tetap ceria selama tindakan, dan pulang
                      membawa hadiah Mobil Remote gratis.
                    </p>

                    <div className="hero-cta-group fade-in-up fade-delay-3 mt-8 flex flex-wrap items-center gap-4">
                      <a
                        href="kontak.html"
                        className="typo-cta inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-2xl bg-[#489BE2] px-7 py-3.5 text-base text-white shadow-md hover:bg-[#3182CE] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#489BE2]"
                      >
                        <CalendarCheck className="h-5 w-5" />
                        <span>Reservasi Sekarang</span>
                      </a>

                      <a
                        href="layanan.html"
                        className="inline-flex min-h-[48px] items-center justify-center rounded-2xl border border-[#FDBA74] bg-[#FFF7ED] px-7 py-3.5 text-base font-bold text-[#EA580C] hover:bg-[#FFEDD5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                      >
                        Lihat Layanan Kami
                      </a>
                    </div>

                    {/* Unboxed Trust Line */}
                    <div className="hero-trust-line hero-text-shadow mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#E2E8F0] pt-6 text-sm font-semibold text-[#334155]">
                      <span className="inline-flex items-center gap-2">
                        <Stethoscope className="h-4 w-4 text-[#489BE2]" />
                        Dokter Berpengalaman
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-[#F2B029]" />
                        Bius Tanpa Jarum
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Gift className="h-4 w-4 text-[#F97316]" />
                        Gratis Mobil Remote
                      </span>
                    </div>
                  </div>

                  {/* Hero Right Visual: Galeri Foto Slider + Maskot Kucing (Fade-Away Desktop + Slider Mobile) */}
                  <div className="hero-right-visual flex flex-col justify-center lg:col-span-6">
                    <div className="hero-gallery-frame">
                      {HERO_GALLERY_PHOTOS.map((photo, idx) => (
                        <img
                          key={photo.src}
                          src={photo.src}
                          alt={photo.alt}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          fetchPriority={idx === 0 ? 'high' : 'low'}
                          referrerPolicy="no-referrer"
                          className={`hero-gallery-slide ${idx === activeHeroSlide ? 'active' : ''}`}
                        />
                      ))}
                    </div>

                    {/* Strip Identitas Maskot Kucing & Hadiah */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]/95 px-4 py-3 shadow-sm">
                      <div className="flex items-center gap-3">
                        {!mascotError ? (
                          <img
                            src={ASSETS.mascotLogo}
                            alt="Maskot Kucing Sunat Nano Circumcision"
                            width={48}
                            height={48}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() => setMascotError(true)}
                            className="h-12 w-12 rounded-xl object-cover border border-[#FDE68A] shrink-0"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EBF5FD] text-[#489BE2] shrink-0">
                            <Smile className="h-6 w-6" />
                          </div>
                        )}
                        <div>
                          <p className="font-heading text-sm font-bold text-[#0F2942]">
                            Maskot Sahabat Anak Sunat Nano
                          </p>
                          <p className="text-xs text-[#475569]">
                            Suasana klinik ceria, bebas cemas &amp; boleh bawa mainan
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#EA580C]">
                        <Gift className="h-4 w-4 shrink-0 text-[#F97316]" />
                        <span>Gratis Mobil Remote</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION STATISTIK */}
            <section
              aria-label="Statistik Kepercayaan Sunat Nano"
              className="border-y border-[#E2E8F0]/80 bg-white/75 backdrop-blur-xs"
            >
              <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
                <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
                  <div className="mobile-center-items flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EBF5FD] text-[#489BE2]">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="typo-stat-number text-2xl text-[#0B4F6C]">6+ Tahun</p>
                      <p className="typo-stat-label">Pengalaman</p>
                    </div>
                  </div>

                  <div className="mobile-center-items flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFFBEB] text-[#D97706]">
                      <Smile className="h-5 w-5 text-[#F2B029]" />
                    </div>
                    <div>
                      <p className="typo-stat-number text-2xl text-[#0B4F6C]">3500+</p>
                      <p className="typo-stat-label">Pasien</p>
                    </div>
                  </div>

                  <div className="mobile-center-items flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#F97316]">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="typo-stat-number text-2xl text-[#0B4F6C]">360+</p>
                      <p className="typo-stat-label">Google Review</p>
                    </div>
                  </div>

                  <div className="mobile-center-items flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EBF5FD] text-[#489BE2]">
                      <Star className="h-5 w-5 fill-[#F2B029] text-[#F2B029]" />
                    </div>
                    <div>
                      <p className="typo-stat-number text-2xl text-[#0B4F6C]">5.0 ★</p>
                      <p className="typo-stat-label">Layanan Bintang 5</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION INTEGRASI GOOGLE (Lokasi Peta & Ulasan Google Maps) */}
            <BerandaMapAndReviewsSection
              hasApiKey={hasMapsApiKey && !quotaExceeded}
              branchesData={branchesData}
              selectedBranchId={selectedBranchId}
              onSelectBranch={setSelectedBranchId}
            />

            {/* SECTION GALERI FOTO BERJALAN (Auto-Slider Crossfade + Ken Burns) */}
            <section
              aria-label="Galeri Foto Berjalan Sunat Nano"
              className="border-t border-[#E2E8F0]/80 bg-white/35 py-16 sm:py-24"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="mx-auto max-w-2xl text-center">
                  <p className="text-base font-bold text-[#EA580C]">
                    Suasana Ceria &amp; Ramah Anak
                  </p>
                  <h2 className="typo-h2 mt-2">
                    Momen Bahagia di <span className="typo-accent-word">Sunat Nano</span>
                  </h2>
                  <p className="typo-subheadline mx-auto mt-3">
                    Anak tetap santai ditemani orang tua, bebas bermain, dan pulang membawa hadiah
                    Mobil Remote gratis.
                  </p>
                </div>

                <div className="mt-10 mx-auto max-w-5xl">
                  <div className="auto-gallery-frame border-2 border-[#BFDBFE]">
                    {BERANDA_AUTO_GALLERY_PHOTOS.map((photo, idx) => (
                      <img
                        key={photo.src}
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`auto-gallery-slide ${idx === activeGallerySlide ? 'active' : ''}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION FASILITAS KIDS FRIENDLY (Bento Grid Hook tepat di atas Paket Harga) */}
            <section
              id="fasilitas-klinik"
              className="border-t border-[#E2E8F0]/80 bg-transparent py-16 sm:py-24"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="mx-auto max-w-2xl text-center">
                  <p className="text-base font-bold text-[#EA580C]">
                    Fasilitas Kids Friendly &amp; Steril
                  </p>
                  <h2 className="typo-h2 mt-2">
                    Bukan Klinik Biasa, Tapi{' '}
                    <span className="typo-accent-word">Tempat Bermain yang Aman</span>
                  </h2>
                  <p className="typo-subheadline mx-auto mt-3">
                    Lingkungan klinik dirancang penuh warna dengan arena bermain anak, ruang tunggu
                    keluarga yang nyaman, serta standar sterilitas medis agar si kecil tetap rileks
                    dan orang tua tenang.
                  </p>
                </div>

                {/* Bento Grid Asimetris (Kiri Besar + Kanan Atas & Bawah) */}
                <div className="fasilitas-bento-grid mt-10">
                  {/* Kontainer Utama (Kiri, Ukuran Besar) */}
                  <div className="fasilitas-bento-card fasilitas-bento-card--main">
                    <span className="fasilitas-floating-badge">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>100% Kids Friendly &amp; Steril</span>
                    </span>
                    {/* GANTI DENGAN FOTO AREA BERMAIN */}
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.27.24_1__cbf582e6.jpeg"
                      alt="Area bermain anak dengan mandi bola dan mainan aman di Sunat Nano Circumcision"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="fasilitas-bento-img"
                    />
                    <div className="fasilitas-bento-caption">
                      <p className="font-heading text-lg font-bold text-white">
                        Area Bermain Anak &amp; Mandi Bola
                      </p>
                      <p className="text-xs sm:text-sm text-white/90">
                        Dilengkapi pagar pengaman &amp; matras empuk ramah balita
                      </p>
                    </div>
                  </div>

                  {/* Kontainer Kanan Atas (Foto Resepsionis) */}
                  <div className="fasilitas-bento-card fasilitas-bento-card--top">
                    {/* GANTI DENGAN FOTO RESEPSIONIS */}
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.27.24_2__2128d973.jpeg"
                      alt="Meja resepsionis ramah anak Klinik Sunat Nano Circumcision"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="fasilitas-bento-img"
                    />
                    <div className="fasilitas-bento-caption">
                      <p className="font-heading text-base font-bold text-white">
                        Resepsionis Ramah Anak
                      </p>
                      <p className="text-xs text-white/90">
                        Sambutan hangat &amp; registrasi nyaman tanpa antre lama
                      </p>
                    </div>
                  </div>

                  {/* Kontainer Kanan Bawah (Foto Ruang Tunggu) */}
                  <div className="fasilitas-bento-card fasilitas-bento-card--bottom">
                    {/* GANTI DENGAN FOTO RUANG TUNGGU */}
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.27.23_66b9f533.jpeg"
                      alt="Ruang tunggu nyaman dengan mural kartun ceria di Klinik Sunat Nano"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="fasilitas-bento-img"
                    />
                    <div className="fasilitas-bento-caption">
                      <p className="font-heading text-base font-bold text-white">
                        Ruang Tunggu Nyaman &amp; Ceria
                      </p>
                      <p className="text-xs text-white/90">
                        Sofa empuk ber-AC dengan mural ceria untuk keluarga
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tombol CTA Section */}
                <div className="mt-10 text-center">
                  <a
                    href="fasilitas.html"
                    className="typo-cta inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-2xl bg-[#489BE2] px-8 py-3.5 text-base text-white shadow-md hover:bg-[#3182CE] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#489BE2]"
                  >
                    <span>Lihat Semua Fasilitas</span>
                    <ArrowRight className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </section>

            {/* SECTION PAKET HARGA: PILIHAN PAKET KHITAN NYAMAN */}
            <section
              id="pilihan-paket"
              className="border-t border-[#DCE8F5]/80 bg-white/30 py-16 sm:py-24"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="mx-auto max-w-2xl text-center">
                  <p className="text-base font-bold text-[#489BE2]">Paket Transparan &amp; Terjangkau</p>
                  <h2 className="typo-h2 mt-2">
                    Pilihan Paket <span className="typo-accent-word">Khitan Nyaman</span>
                  </h2>
                  <p className="typo-subheadline mx-auto mt-3">
                    Pilih paket layanan sesuai kebutuhan si kecil dengan penanganan ramah anak dan
                    fasilitas lengkap.
                  </p>
                </div>

                <div className="pricing-beranda-grid mt-12">
                  {BERANDA_PRICING_PACKAGES.map((pkg) => (
                    <article
                      key={pkg.id}
                      className={`pricing-beranda-card ${
                        pkg.isBestSeller ? 'pricing-beranda-card--vip' : ''
                      }`}
                    >
                      {pkg.isBestSeller && (
                        <span className="badge-best-seller">BEST SELLER</span>
                      )}

                      <div>
                        <p className={`text-sm font-bold uppercase tracking-wide ${pkg.accentColor}`}>
                          Sunat Nano
                        </p>
                        <h3 className="typo-card-title mt-1.5 text-2xl text-[#0F2942]">
                          {pkg.title}
                        </h3>
                        <p className="pricing-beranda-price mt-3">
                          {pkg.price}
                        </p>

                        <ul className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-5 text-left">
                          {pkg.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 text-base font-semibold text-[#334155]"
                            >
                              <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#F2B029]" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8">
                        <button
                          type="button"
                          onClick={() => openConsultation(`${pkg.title} (${pkg.price})`)}
                          className={`typo-cta inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base transition-colors ${pkg.buttonClass}`}
                        >
                          <MessageCircle className="h-5 w-5" />
                          <span>Pilih Paket</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION 2 (TEASER): LAYANAN SUNAT SESUAI USIA */}
            <section
              id="cuplikan-layanan"
              className="border-t border-[#E2E8F0]/80 bg-transparent py-16 sm:py-24"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="mx-auto max-w-2xl text-center">
                  <p className="text-base font-bold text-[#EA580C]">
                    Layanan Ramah Semua Usia
                  </p>
                  <h2 className="typo-h2 mt-2">
                    Layanan Sunat <span className="typo-accent-word">Sesuai Usia</span>
                  </h2>
                  <p className="typo-subheadline mx-auto mt-3">
                    Penanganan lembut, aman, dan profesional untuk buah hati mulai dari usia bayi,
                    anak-anak, hingga dewasa.
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {teaserServices.map((service, idx) => {
                    const topAccent =
                      idx === 0
                        ? 'border-t-4 border-t-[#489BE2]'
                        : idx === 1
                        ? 'border-t-4 border-t-[#F2B029]'
                        : 'border-t-4 border-t-[#F97316]';
                    const imageFrame =
                      idx === 0
                        ? 'border-[#BFDBFE] bg-[#EBF5FD]'
                        : idx === 1
                        ? 'border-[#FDE68A] bg-[#FFFBEB]'
                        : 'border-[#FDBA74] bg-[#FFF7ED]';

                    return (
                      <article
                        key={service.id}
                        className={`flex flex-col items-center rounded-3xl border border-[#E2E8F0] ${topAccent} bg-[#F8FAFC] p-6 text-center shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5`}
                      >
                        <div
                          className={`w-full overflow-hidden rounded-2xl border ${imageFrame} bg-white aspect-square p-2`}
                        >
                          {/* GANTI GAMBAR LAYANAN */}
                          {service.teaserImageSrc ? (
                            <img
                              src={service.teaserImageSrc}
                              alt={service.teaserImageAlt || service.title}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center">
                              {renderServiceIcon(service.iconKey)}
                            </div>
                          )}
                        </div>
                        <h3 className="typo-card-title mt-5 text-xl sm:text-2xl">
                          {service.title}
                        </h3>
                      </article>
                    );
                  })}
                </div>

                <div className="mt-10 text-center">
                  <a
                    href="layanan.html"
                    className="typo-cta inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-2xl border border-[#FDBA74] bg-[#FFF7ED] px-8 py-3.5 text-base text-[#EA580C] shadow-sm hover:bg-[#FFEDD5] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                  >
                    <span>Lihat Semua Layanan</span>
                    <ArrowRight className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </section>

            {/* KARTU CABANG TERDEKAT (3 KOLOM, KONTEN MENU CABANG DI BERANDA) */}
            {renderBranchCardsSection()}
          </>
        )}

        {/* SUBMENU 1: CABANG & INTEGRASI GOOGLE MAPS (cabang.html) */}
        {!customRoute && currentPage === 'cabang' && (
          <>
            <section className="relative overflow-hidden bg-transparent pt-28 pb-10 sm:pt-32 sm:pb-12">
              <div
                aria-hidden="true"
                className="mobile-bg-decor pointer-events-none absolute -top-24 right-0 h-[380px] w-[380px] rounded-full bg-[#489BE2]/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="mobile-bg-decor pointer-events-none absolute bottom-0 -left-24 h-[340px] w-[340px] rounded-full bg-[#F2B029]/15 blur-3xl"
              />

              <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                  <div className="max-w-2xl">
                    <p className="inline-flex items-center gap-2 text-base font-bold text-[#16A34A]">
                      <MapPin className="h-4 w-4" />
                      <span>Jaringan Klinik Resmi Jawa Timur</span>
                    </p>
                    <h1 className="typo-h1 mt-2">
                      Cabang &amp; <span className="typo-accent-word">Lokasi Klinik</span>
                    </h1>
                    <p className="typo-subheadline mt-4">
                      Informasi lengkap alamat, nomor kontak WhatsApp, jam operasional, ulasan
                      pasien, serta integrasi peta Google Maps untuk cabang Surabaya, Sidoarjo, dan
                      Bangkalan.
                    </p>
                  </div>

                  <a
                    href="kontak.html"
                    className="typo-cta inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#489BE2] px-6 py-3 text-sm sm:text-base text-white shadow-sm hover:bg-[#3182CE] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    <span>Reservasi Cabang</span>
                  </a>
                </div>
              </div>
            </section>

            {/* KARTU CABANG TERDEKAT (3 KOLOM) */}
            {renderBranchCardsSection()}

            {/* PETA INTERAKTIF LOKASI CABANG (EMBED GOOGLE MAPS IFRAME) */}
            <section
              id="lokasi-peta"
              className="border-t border-[#E2E8F0]/80 bg-white/45 py-14 sm:py-20"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="mx-auto max-w-2xl text-center">
                  <p className="text-base font-bold text-[#489BE2]">Peta Lokasi Resmi</p>
                  <h2 className="typo-h2 mt-2">
                    Integrasi <span className="typo-accent-word">Google Maps</span>
                  </h2>
                  <p className="typo-subheadline mx-auto mt-3">
                    Pilih kota cabang di bawah untuk melihat peta arah menuju klinik beserta
                    informasi kontak lengkap.
                  </p>
                </div>

                {/* Tab Interaktif: Surabaya, Sidoarjo, Bangkalan */}
                <div className="mt-8 flex justify-center">
                  <div
                    role="tablist"
                    aria-label="Pilih Lokasi Cabang Peta"
                    className="location-tabs-bar"
                  >
                    {BRANCH_DIRECTORY.map((branch) => {
                      const isActive = activeLocationTab === branch.id;
                      return (
                        <button
                          key={branch.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          data-active={isActive ? 'true' : undefined}
                          onClick={() => {
                            setActiveLocationTab(branch.id);
                            setSelectedBranchId(branch.id);
                          }}
                          className="location-tab-btn"
                        >
                          <MapPin className="h-4 w-4 shrink-0" />
                          <span>{branch.cityLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Panel Peta & Detail Informasi Cabang (Transisi Fade) */}
                <div
                  key={activeLocationBranch.id}
                  className="location-panel-fade mt-8 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-6 shadow-[var(--shadow-card)]"
                >
                  <div className="overflow-hidden rounded-[20px] bg-white shadow-xs">
                    {/* GANTI SRC IFRAME INI DENGAN KODE EMBED DARI GOOGLE MAPS ANDA */}
                    <iframe
                      title={`Peta ${activeLocationBranch.clinicName}`}
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(
                        activeLocationBranch.mapsQuery
                      )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                      className="branch-embed-map"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>

                  <div className="mt-5 flex flex-col gap-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-2 text-left">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-heading text-xl font-bold text-[#0F2942]">
                          {activeLocationLive?.displayName || activeLocationBranch.clinicName}
                        </h3>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] border border-[#FDE68A] px-3 py-0.5 text-xs font-bold text-[#B45309] tabular-nums">
                          <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                          {(
                            activeLocationLive?.rating ?? activeLocationBranch.fallbackRating
                          ).toFixed(1)}{' '}
                          (
                          {activeLocationLive?.userRatingCount ??
                            activeLocationBranch.fallbackReviewCount}
                          + ulasan)
                        </span>
                      </div>

                      <p className="text-sm text-[#334155]">
                        {activeLocationLive?.formattedAddress ||
                          activeLocationBranch.fallbackAddress}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm font-semibold text-[#475569]">
                        <span className="inline-flex items-center gap-1.5">
                          <Phone className="h-4 w-4 text-[#16A34A]" />
                          <span className="tabular-nums">
                            {activeLocationBranch.whatsappDisplay}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-4 w-4 text-[#489BE2]" />
                          <span>{activeLocationBranch.operatingHours}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <a
                        href={
                          activeLocationLive?.googleMapsUri || activeLocationBranch.mapsSearchUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#0F2942] bg-white px-4 py-2.5 text-sm font-bold text-[#0F2942] hover:bg-[#F8FAFC] transition-colors whitespace-nowrap"
                      >
                        <span>Buka Maps</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          openConsultation(`Konsultasi Cabang ${activeLocationBranch.cityLabel}`)
                        }
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#22C55E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#16A34A] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Chat WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* INTEGRASI LIVE GOOGLE MAPS & ULASAN GOOGLE */}
            <BerandaMapAndReviewsSection
              hasApiKey={hasMapsApiKey && !quotaExceeded}
              branchesData={branchesData}
              selectedBranchId={selectedBranchId}
              onSelectBranch={setSelectedBranchId}
            />
          </>
        )}

        {/* SUBMENU 2: EDUKASI ORANG TUA (edukasi.html) */}
        {!customRoute && currentPage === 'edukasi' && (
          <section
            id="edukasi-orang-tua"
            className="relative overflow-hidden bg-transparent pt-28 pb-16 sm:pt-32 sm:pb-24"
          >
            <div
              aria-hidden="true"
              className="mobile-bg-decor pointer-events-none absolute -top-24 right-0 h-[380px] w-[380px] rounded-full bg-[#489BE2]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="mobile-bg-decor pointer-events-none absolute bottom-0 -left-24 h-[340px] w-[340px] rounded-full bg-[#F2B029]/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="inline-flex items-center gap-2 text-base font-bold text-[#0B4F6C]">
                    <BookOpen className="h-4 w-4 text-[#489BE2]" />
                    <span>Panduan Medis &amp; Persiapan Anak</span>
                  </p>
                  <h1 className="typo-h1 mt-2">
                    Edukasi untuk <span className="typo-accent-word">Orang Tua</span>
                  </h1>
                  <p className="typo-subheadline mt-4">
                    Kumpulan draf informasi penting seputar metode sunat modern, persiapan mental
                    anak, hingga perawatan nyaman di rumah.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto shrink-0">
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateCustomRoute('/blog');
                    }}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border-2 border-[#489BE2] bg-white/90 px-5 py-3 font-heading text-sm sm:text-base font-bold text-[#0B4F6C] shadow-sm hover:bg-[#EBF5FD] transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="h-4 w-4 text-[#489BE2]" />
                    <span>Semua Artikel Blog</span>
                  </a>
                  <a
                    href="/kontak.html"
                    className="typo-cta inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#489BE2] px-6 py-3 text-sm sm:text-base text-white shadow-sm hover:bg-[#3182CE] transition-colors whitespace-nowrap"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    <span>Reservasi Sekarang</span>
                  </a>
                </div>
              </div>

              {/* Artikel Blog Aktif */}
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {BLOG_ARTICLES.map((post) => {
                  const postPath = `/blog/${post.slug}`;
                  return (
                    <article
                      key={post.id}
                      className="group flex flex-col overflow-hidden rounded-3xl border border-[#BAE6FD] bg-white/95 shadow-md shadow-[#0F2942]/5 transition-all hover:-translate-y-0.5 hover:border-[#489BE2] hover:shadow-lg"
                    >
                      <a
                        href={postPath}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateCustomRoute(postPath);
                        }}
                        className="relative block overflow-hidden bg-[#EBF5FD]"
                      >
                        <img
                          src={post.thumbnail}
                          alt={post.thumbnailAlt}
                          width={640}
                          height={360}
                          loading="lazy"
                          decoding="async"
                          className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-[#F2B029] px-3 py-1 font-heading text-xs font-bold text-[#0F2942] shadow-sm">
                          {post.category} · {post.cityTag}
                        </span>
                      </a>
                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-xs font-semibold text-[#64748B]">
                          {post.dateLabel} · {post.readTime}
                        </p>
                        <h2 className="mt-2 font-heading text-xl font-bold leading-snug text-[#0F2942] group-hover:text-[#0284C7] transition-colors">
                          <a
                            href={postPath}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateCustomRoute(postPath);
                            }}
                          >
                            {post.title}
                          </a>
                        </h2>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
                          {post.excerpt}
                        </p>
                        <div className="mt-5 pt-2">
                          <a
                            href={postPath}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateCustomRoute(postPath);
                            }}
                            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#489BE2] px-4 py-2.5 font-heading text-sm font-bold text-white hover:bg-[#3182CE] transition-colors"
                          >
                            <span>Baca Artikel Lengkap</span>
                            <ArrowRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="education-grid mt-10">
                {PARENT_EDUCATION_ARTICLES.map((article) => (
                  <article key={article.id} className="education-card">
                    <div>
                      <span className="badge-draf">{article.badge}</span>
                      <h2 className="mt-3 font-heading text-lg sm:text-xl font-bold leading-snug text-[#0F2942]">
                        {article.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                        {article.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => openConsultation(article.topicPrompt)}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm font-bold text-[#0F2942] hover:border-[#0F2942] hover:bg-[#0F2942] hover:text-white transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Tanya admin</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SUBMENU 3: KONTAK & RESERVASI (kontak.html) */}
        {!customRoute && currentPage === 'kontak' && (
          <section
            id="kontak-reservasi"
            className="relative overflow-hidden bg-transparent pt-28 pb-16 sm:pt-32 sm:pb-24"
          >
            <div
              aria-hidden="true"
              className="mobile-bg-decor pointer-events-none absolute -top-24 right-0 h-[380px] w-[380px] rounded-full bg-[#489BE2]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="mobile-bg-decor pointer-events-none absolute bottom-0 -left-24 h-[340px] w-[340px] rounded-full bg-[#F2B029]/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="inline-flex items-center gap-2 text-base font-bold text-[#16A34A]">
                    <Phone className="h-4 w-4" />
                    <span>Pendaftaran Cepat &amp; Mudah</span>
                  </p>
                  <h1 className="typo-h1 mt-2">
                    Kontak &amp; <span className="typo-accent-word">Reservasi</span>
                  </h1>
                  <p className="typo-subheadline mt-4">
                    Isi formulir konsultasi atau pemesanan jadwal di bawah, pesan akan langsung
                    terhubung ke WhatsApp admin klinik kami.
                  </p>
                </div>

                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="typo-cta inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#22C55E] px-6 py-3 text-sm sm:text-base text-white shadow-sm hover:bg-[#16A34A] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat WhatsApp Admin</span>
                </a>
              </div>

              <div className="reservation-grid mt-10">
                {/* Kolom Kiri: Form Reservasi WhatsApp */}
                <div className="reservation-form-card rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-[var(--shadow-card)]">
                  <form onSubmit={handleReservationSubmit} noValidate className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="res-parent-name"
                          className="mb-1.5 block text-sm font-bold text-[#0F2942]"
                        >
                          Nama orang tua
                        </label>
                        <input
                          id="res-parent-name"
                          type="text"
                          required
                          value={resParentName}
                          onChange={(e) => setResParentName(e.target.value)}
                          placeholder="Contoh: Ayah Dimas / Bunda Rina"
                          className="reservation-input"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="res-patient-name"
                          className="mb-1.5 block text-sm font-bold text-[#0F2942]"
                        >
                          Nama pasien <span className="font-normal text-[#64748B]">(opsional)</span>
                        </label>
                        <input
                          id="res-patient-name"
                          type="text"
                          value={resPatientName}
                          onChange={(e) => setResPatientName(e.target.value)}
                          placeholder="Nama panggilan anak"
                          className="reservation-input"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="res-patient-age"
                          className="mb-1.5 block text-sm font-bold text-[#0F2942]"
                        >
                          Usia pasien
                        </label>
                        <input
                          id="res-patient-age"
                          type="text"
                          required
                          value={resPatientAge}
                          onChange={(e) => setResPatientAge(e.target.value)}
                          placeholder="Contoh: 7 tahun"
                          className="reservation-input"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="res-branch"
                          className="mb-1.5 block text-sm font-bold text-[#0F2942]"
                        >
                          Cabang
                        </label>
                        <select
                          id="res-branch"
                          value={resBranch}
                          onChange={(e) =>
                            setResBranch(e.target.value as BranchDirectoryItem['cityLabel'])
                          }
                          className="reservation-input"
                        >
                          <option value="Surabaya">Surabaya</option>
                          <option value="Sidoarjo">Sidoarjo</option>
                          <option value="Bangkalan">Bangkalan</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="res-service"
                          className="mb-1.5 block text-sm font-bold text-[#0F2942]"
                        >
                          Layanan
                        </label>
                        <select
                          id="res-service"
                          value={resService}
                          onChange={(e) => setResService(e.target.value)}
                          className="reservation-input"
                        >
                          <option value="Nano Klemp (Rp 1.900.000)">
                            Nano Klemp (Rp 1.900.000)
                          </option>
                          <option value="Glanpro Bipolar pensealer VIP (Rp 2.700.000)">
                            Glanpro Bipolar pensealer VIP (Rp 2.700.000)
                          </option>
                          <option value="Sunat Bayi">Sunat Bayi</option>
                          <option value="Sunat Anak (Reguler / Gemuk / ABK)">
                            Sunat Anak (Reguler / Gemuk / ABK)
                          </option>
                          <option value="Sunat Remaja & Dewasa">Sunat Remaja &amp; Dewasa</option>
                          <option value="Layanan Home Visit">Layanan Home Visit</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="res-message"
                        className="mb-1.5 block text-sm font-bold text-[#0F2942]"
                      >
                        Pesan / pertanyaan
                      </label>
                      <textarea
                        id="res-message"
                        rows={4}
                        value={resMessage}
                        onChange={(e) => setResMessage(e.target.value)}
                        placeholder="Tulis rencana jadwal atau pertanyaan seputar kondisi anak..."
                        className="reservation-input resize-y"
                      />
                    </div>

                    {resFormError && (
                      <p
                        role="alert"
                        className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-2.5 text-sm font-semibold text-[#B91C1C]"
                      >
                        {resFormError}
                      </p>
                    )}

                    <button type="submit" className="btn-wa-submit">
                      <Send className="h-5 w-5" />
                      <span>Kirim ke WhatsApp</span>
                    </button>

                    {resSubmittedUrl && (
                      <div className="rounded-2xl border border-[#86EFAC] bg-[#F0FDF4] p-4 text-sm text-[#166534]">
                        <p className="font-bold">
                          Pesan reservasi siap dikirim ke WhatsApp Admin!
                        </p>
                        <a
                          href={resSubmittedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 font-bold text-[#15803D] underline hover:text-[#14532D]"
                        >
                          <span>Klik di sini jika WhatsApp belum terbuka otomatis</span>
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    )}
                  </form>
                </div>

                {/* Kolom Kanan: Gambar Gedung Klinik + Info Singkat */}
                <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] shadow-[var(--shadow-card)]">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#E2E8F0]">
                    <img
                      src={ASSETS.clinicMainExterior}
                      alt="Gedung Klinik Utama Sunat Nano Circumcision"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="p-6 text-left">
                    <h2 className="font-heading text-xl font-bold text-[#0F2942]">
                      Sunat Nano Circumcision
                    </h2>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                      <span className="inline-flex items-center gap-1 font-bold text-[#D97706] tabular-nums">
                        <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                        5.0
                      </span>
                      <span className="text-[#475569] tabular-nums">
                        (360+ ulasan bintang 5)
                      </span>
                    </div>

                    <ul className="mt-4 space-y-3 border-t border-[#E2E8F0] pt-4 text-sm text-[#334155]">
                      <li className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#489BE2]" />
                        <span>
                          Cabang Surabaya, Sidoarjo &amp; Bangkalan (Klinik &amp; Home Visit)
                        </span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Phone className="h-4 w-4 shrink-0 text-[#16A34A]" />
                        <a
                          href={buildWhatsAppLink()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-[#0F2942] hover:text-[#16A34A] tabular-nums"
                        >
                          WhatsApp: {WHATSAPP_CONFIG.displayNumber}
                        </a>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Clock className="h-4 w-4 shrink-0 text-[#F2B029]" />
                        <span>Jam Buka: Setiap Hari · 08.00 – 20.00 WIB</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* HALAMAN 2: METODE (metode.html) — KARTU METODE INTERAKTIF */}
        {!customRoute && currentPage === 'metode' && (
          <section
            id="metode"
            className="relative overflow-hidden bg-transparent pt-28 pb-16 sm:pt-32 sm:pb-24"
          >
            <div
              aria-hidden="true"
              className="mobile-bg-decor pointer-events-none absolute -top-24 right-0 h-[380px] w-[380px] rounded-full bg-[#489BE2]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="mobile-bg-decor pointer-events-none absolute bottom-12 -left-24 h-[340px] w-[340px] rounded-full bg-[#F2B029]/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
              <div className="max-w-2xl">
                <p className="text-base font-bold text-[#489BE2]">Teknologi Sunat Modern</p>
                <h1 className="typo-h1 mt-2">
                  Metode <span className="typo-accent-word">Sunat Nano</span>
                </h1>
                <p className="typo-subheadline mt-4">
                  Klik tombol <strong>Selengkapnya</strong> pada tiap kartu metode untuk melihat
                  detail cara kerja dan keunggulannya bagi buah hati.
                </p>
              </div>

              {/* Kartu Metode Interaktif: Awalnya hanya Ikon/Gambar, Judul Singkat & Tombol Selengkapnya */}
              <div className="mt-10 grid items-start gap-6 md:grid-cols-3">
                {CORE_METHODS.map((method, idx) => {
                  const isOpen = Boolean(expandedMethodIds[method.id]);
                  const topAccent =
                    idx === 0
                      ? 'border-t-4 border-t-[#489BE2]'
                      : idx === 1
                      ? 'border-t-4 border-t-[#F2B029]'
                      : 'border-t-4 border-t-[#F97316]';
                  const iconTile =
                    idx === 0
                      ? 'bg-[#EBF5FD] border-[#BFDBFE]'
                      : idx === 1
                      ? 'bg-[#FFFBEB] border-[#FDE68A]'
                      : 'bg-[#FFF7ED] border-[#FDBA74]';
                  const subColor =
                    idx === 0
                      ? 'text-[#489BE2]'
                      : idx === 1
                      ? 'text-[#D97706]'
                      : 'text-[#EA580C]';

                  return (
                    <motion.article
                      key={method.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className={`rounded-3xl border border-[#E2E8F0] ${topAccent} bg-white p-6 sm:p-7 shadow-[var(--shadow-card)]`}
                    >
                      {/* Tampilan Depan Ringkas: Gambar/Ikon Alat + Judul Singkat + Tombol Selengkapnya */}
                      <div className="flex flex-col items-center text-center">
                        <div
                          className={`w-full overflow-hidden rounded-2xl border ${iconTile} bg-white aspect-square p-2`}
                        >
                          {/* GANTI DENGAN GAMBAR ALAT */}
                          <img
                            src={method.imageSrc}
                            alt={method.imageAlt}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-contain"
                          />
                        </div>

                        <h2 className="typo-card-title mt-5 text-xl sm:text-2xl">
                          {method.title}
                        </h2>

                        <button
                          type="button"
                          onClick={() => toggleMethodDetail(method.id)}
                          aria-expanded={isOpen}
                          className="mt-3 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#EBF5FD] px-4 py-2 text-sm font-bold text-[#2D7FC4] hover:bg-[#DBEAFE] transition-colors"
                        >
                          <span>{isOpen ? 'Tutup ▲' : 'Selengkapnya ▼'}</span>
                        </button>
                      </div>

                      {/* Panel Penjelasan Slide-Down */}
                      <div className="method-detail-panel" data-open={isOpen}>
                        <div className="method-detail-inner">
                          <div className="mt-5 border-t border-[#E2E8F0] pt-5 text-left">
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${iconTile}`}
                              >
                                {renderMethodIcon(method.iconKey)}
                              </span>
                              <p
                                className={`text-xs font-bold uppercase tracking-wider ${subColor}`}
                              >
                                {method.subtitle}
                              </p>
                            </div>

                            <p className="typo-card-desc mt-3 text-sm sm:text-base">
                              {method.description}
                            </p>

                            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3">
                              <span className="text-xs sm:text-sm font-bold text-[#0F2942]">
                                {method.highlight}
                              </span>
                              <button
                                type="button"
                                onClick={() => openConsultation(`Tanya Metode ${method.title}`)}
                                className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#489BE2] hover:text-[#EA580C] transition-colors"
                              >
                                <span>Konsultasi</span>
                                <Sparkles className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              {/* Transparansi Paket & Biaya Sunat Nano */}
              <div className="mt-16 rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-10 shadow-[var(--shadow-card)]">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                  <div className="max-w-2xl">
                    <p className="text-sm font-bold text-[#EA580C]">
                      Transparansi Biaya &amp; Paket
                    </p>
                    <h2 className="headline-balance mt-1.5 font-heading text-2xl sm:text-3xl font-bold text-[#0F2942]">
                      Pilihan Paket &amp; Estimasi Biaya Resmi
                    </h2>
                    <p className="mt-2 text-base text-[#475569]">
                      Semua paket sudah termasuk{' '}
                      <strong className="text-[#0F2942]">bius tanpa jarum suntik</strong> dan{' '}
                      <strong className="text-[#0F2942]">hadiah Mobil Remote gratis</strong>.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPricelistModalOpen(true)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-2.5 text-sm font-bold text-[#B45309] hover:bg-[#FEF3C7] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
                  >
                    <span>Lihat Brosur Harga Resmi</span>
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>

                {/* Segmented Category Selector */}
                <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div
                    role="tablist"
                    aria-label="Kategori Pasien Sunat Nano"
                    className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-[#EBF5FD] p-1.5 border border-[#BFDBFE]"
                  >
                    {PATIENT_CATEGORIES.map((category) => {
                      const isActive = selectedCategory === category.id;
                      return (
                        <button
                          key={category.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setSelectedCategory(category.id)}
                          className={`min-h-[40px] rounded-xl px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                            isActive
                              ? 'bg-[#489BE2] text-white shadow-sm'
                              : 'text-[#475569] hover:text-[#0F2942]'
                          }`}
                        >
                          {category.label}
                        </button>
                      );
                    })}
                  </div>

                  {activeCategoryMeta && (
                    <p className="text-sm text-[#475569]">{activeCategoryMeta.description}</p>
                  )}
                </div>

                {/* Package Cards */}
                <div className="mt-10 grid gap-x-7 gap-y-10 md:grid-cols-2">
                  {activePackages.map((pkg) => {
                    const price = pkg.prices[selectedCategory];
                    const isFavorite = Boolean(pkg.highlight);
                    const isVip = pkg.name.toUpperCase().includes('VIP');
                    const isFeaturesOpen = Boolean(expandedPackageIds[pkg.id]);

                    return (
                      <div
                        key={pkg.id}
                        className={`relative flex flex-col justify-between rounded-2xl border p-6 transition-shadow duration-200 ${
                          isFavorite
                            ? 'border-[#489BE2] bg-[#EBF5FD]/60 shadow-sm'
                            : 'border-[#E2E8F0] bg-[#F8FAFC]'
                        }`}
                      >
                        {isVip && (
                          <span
                            className="vip-crown"
                            role="img"
                            aria-label="Mahkota Paket VIP"
                          >
                            👑
                          </span>
                        )}

                        <div>
                          {/* GANTI DENGAN GAMBAR PAKET */}
                          <img
                            src={pkg.imageSrc}
                            alt={pkg.imageAlt}
                            width={96}
                            height={96}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="card-image"
                          />

                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                            <span className="text-[#489BE2]">{pkg.shortTag}</span>
                            {pkg.highlight && (
                              <span className="rounded-full bg-[#FFFBEB] border border-[#FDE68A] px-2.5 py-0.5 text-[#EA580C]">
                                {pkg.highlight}
                              </span>
                            )}
                          </div>

                          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                            <h3 className="font-heading text-xl font-bold text-[#0F2942]">
                              {pkg.name}
                            </h3>
                            <p className="font-heading text-2xl font-bold text-[#EA580C] tabular-nums">
                              {price}
                            </p>
                          </div>

                          <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                            {pkg.summary}
                          </p>

                          <div className="mt-4 border-t border-[#E2E8F0] pt-4">
                            <div className="fitur-list" data-open={isFeaturesOpen}>
                              <ul className="space-y-2">
                                {pkg.features.map((feat) => (
                                  <li
                                    key={feat}
                                    className="flex items-start gap-2.5 text-sm text-[#0F2942]"
                                  >
                                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B029]" />
                                    <span>{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <button
                              type="button"
                              onClick={() => togglePackageFeatures(pkg.id)}
                              aria-expanded={isFeaturesOpen}
                              className="btn-toggle-fitur"
                            >
                              {isFeaturesOpen ? 'Tutup ▲' : 'Selengkapnya ▼'}
                            </button>
                          </div>
                        </div>

                        <div className="mt-6 pt-2">
                          <a
                            href={`kontak.html?layanan=${encodeURIComponent(
                              `${pkg.name} - ${activeCategoryMeta?.label ?? ''} (${price})`
                            )}`}
                            className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors ${
                              isFavorite
                                ? 'bg-[#489BE2] text-white hover:bg-[#3182CE]'
                                : 'bg-white border border-[#FDBA74] text-[#EA580C] hover:bg-[#FFF7ED]'
                            }`}
                          >
                            <CalendarCheck className="h-4 w-4" />
                            <span>Reservasi Paket Ini</span>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tombol Konsultasi Bawah */}
              <div className="mt-14 text-center">
                <p className="text-base font-semibold text-[#334155]">
                  Masih bingung memilih metode terbaik untuk buah hati? Konsultasi gratis bersama
                  tim dokter kami.
                </p>
                <button
                  type="button"
                  onClick={() => openConsultation('Tanya Rekomendasi Metode Sunat Nano')}
                  className="typo-cta mt-4 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-2xl bg-[#489BE2] px-8 py-3.5 text-base text-white shadow-md hover:bg-[#3182CE] transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Konsultasi Gratis</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* HALAMAN 3: LAYANAN (layanan.html) */}
        {!customRoute && currentPage === 'layanan' && (
          <section
            id="layanan"
            className="relative overflow-hidden bg-transparent pt-28 pb-16 sm:pt-32 sm:pb-24"
          >
            <div
              aria-hidden="true"
              className="mobile-bg-decor pointer-events-none absolute -top-24 right-0 h-[380px] w-[380px] rounded-full bg-[#489BE2]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="mobile-bg-decor pointer-events-none absolute bottom-0 -left-24 h-[340px] w-[340px] rounded-full bg-[#F2B029]/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-base font-bold text-[#EA580C]">
                    Layanan Lengkap Sesuai Usia &amp; Kebutuhan
                  </p>
                  <h1 className="typo-h1 mt-2">
                    Layanan <span className="typo-accent-word">Kami</span>
                  </h1>
                  <p className="typo-subheadline mt-4">
                    Mulai dari sunat bayi, anak-anak, remaja, dewasa, hingga sunat perbaikan dan
                    layanan Home Visit ke rumah Anda.
                  </p>
                </div>

                <a
                  href="kontak.html"
                  className="typo-cta inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#489BE2] px-6 py-3 text-sm sm:text-base text-white shadow-sm hover:bg-[#3182CE] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Reservasi Layanan</span>
                </a>
              </div>

              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICE_CATEGORIES.map((service, idx) => {
                  const cycle = idx % 3;
                  const iconBox =
                    cycle === 0
                      ? 'bg-[#EBF5FD] border-[#BFDBFE]'
                      : cycle === 1
                      ? 'bg-[#FFFBEB] border-[#FDE68A]'
                      : 'bg-[#FFF7ED] border-[#FDBA74]';
                  const tagText =
                    cycle === 0
                      ? 'text-[#489BE2]'
                      : cycle === 1
                      ? 'text-[#D97706]'
                      : 'text-[#EA580C]';

                  return (
                    <article
                      key={service.id}
                      className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-7 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl border shadow-xs ${iconBox}`}
                          >
                            {renderServiceIcon(service.iconKey)}
                          </div>
                          <span className={`text-xs font-bold ${tagText}`}>
                            {service.ageOrScope}
                          </span>
                        </div>

                        <h2 className="typo-card-title mt-5">{service.title}</h2>
                        <p className="typo-card-desc mt-2.5">{service.description}</p>
                      </div>

                      <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                        <button
                          type="button"
                          onClick={() => openConsultation(service.topicPrompt)}
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#489BE2] hover:text-[#EA580C] transition-colors"
                        >
                          <span>Konsultasi {service.title}</span>
                          <Sparkles className="h-4 w-4" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="mt-14 text-center">
                <button
                  type="button"
                  onClick={() => openConsultation('Jadwalkan Layanan Sunat Nano')}
                  className="typo-cta inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-2xl bg-[#489BE2] px-8 py-3.5 text-base text-white shadow-md hover:bg-[#3182CE] transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Konsultasi Gratis Sekarang</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* HALAMAN 4: GALERI (galeri.html) */}
        {!customRoute && currentPage === 'galeri' && (
          <section
            id="galeri"
            className="relative overflow-hidden bg-transparent pt-28 pb-16 sm:pt-32 sm:pb-24"
          >
            <div
              aria-hidden="true"
              className="mobile-bg-decor pointer-events-none absolute -top-24 right-0 h-[380px] w-[380px] rounded-full bg-[#489BE2]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="mobile-bg-decor pointer-events-none absolute bottom-0 -left-24 h-[340px] w-[340px] rounded-full bg-[#F2B029]/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="inline-flex items-center gap-2 text-base font-bold text-[#489BE2]">
                    <Images className="h-4 w-4" />
                    <span>Dokumentasi Keluarga &amp; Buah Hati</span>
                  </p>
                  <h1 className="typo-h1 mt-2">
                    Galeri <span className="typo-accent-word">Keceriaan</span>
                  </h1>
                  <p className="typo-subheadline mt-4">
                    Momen hangat dan senyum ceria anak-anak bersama orang tua serta tim dokter Sunat
                    Nano Circumcision.
                  </p>
                </div>

                <a
                  href="kontak.html"
                  className="typo-cta inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#489BE2] px-6 py-3 text-sm sm:text-base text-white shadow-sm hover:bg-[#3182CE] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Reservasi Kunjungan</span>
                </a>
              </div>

              {/* Grid / Masonry Foto Keluarga & Anak */}
              <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
                {GALLERY_PHOTOS.map((photo, idx) => {
                  const badgeStyle =
                    idx % 3 === 0
                      ? 'bg-[#EBF5FD] text-[#2D7FC4] border-[#BFDBFE]'
                      : idx % 3 === 1
                      ? 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
                      : 'bg-[#FFF7ED] text-[#EA580C] border-[#FDBA74]';

                  return (
                    <figure
                      key={photo.id}
                      className="break-inside-avoid overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div className="overflow-hidden bg-[#EBF5FD]">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-auto object-cover"
                        />
                      </div>
                      <figcaption className="p-5">
                        <span
                          className={`inline-block rounded-full border px-3 py-0.5 text-xs font-bold ${badgeStyle}`}
                        >
                          {photo.category}
                        </span>
                        <h2 className="mt-2.5 font-heading text-lg font-bold text-[#0F2942]">
                          {photo.title}
                        </h2>
                        <p className="mt-1 text-sm text-[#475569]">{photo.alt}</p>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>

              <div className="mt-14 text-center">
                <button
                  type="button"
                  onClick={() => openConsultation('Konsultasi Sunat Anak')}
                  className="typo-cta inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-2xl bg-[#489BE2] px-8 py-3.5 text-base text-white shadow-md hover:bg-[#3182CE] transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Konsultasi Gratis</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* HALAMAN FASILITAS KLINIK (fasilitas.html) */}
        {!customRoute && currentPage === 'fasilitas' && (
          <>
            {/* 1. HERO SECTION KECIL */}
            <section className="relative overflow-hidden bg-transparent pt-28 pb-10 sm:pt-32 sm:pb-14">
              <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-4 py-1 text-xs sm:text-sm font-bold text-[#B45309]">
                  🎠 100% Kids Friendly &amp; Steril
                </span>
                <h1 className="typo-h1 mt-4">
                  Fasilitas Modern{' '}
                  <span className="typo-accent-word">Sunat Nano</span>
                </h1>
                <p className="typo-subheadline mx-auto mt-3">
                  Kenyamanan dan keamanan buah hati adalah prioritas kami.
                </p>
              </div>
            </section>

            {/* 2. GALERI FOTO (MASONRY GRID 4 FOTO BERVARIASI) */}
            <section className="border-t border-[#E2E8F0]/80 bg-white/35 py-12 sm:py-16">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="fasilitas-masonry-grid">
                  {/* Foto 1: Area Bermain Anak (Memanjang) */}
                  <figure className="fasilitas-masonry-card fasilitas-masonry-card--tall">
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.27.24_1__cbf582e6.jpeg"
                      alt="Area Bermain Anak (Playground) Sunat Nano"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="fasilitas-masonry-img"
                    />
                    <figcaption className="fasilitas-bento-caption">
                      <p className="font-heading text-lg font-bold text-white">
                        Area Bermain Anak (Playground)
                      </p>
                      <p className="text-xs sm:text-sm text-white/90">
                        Mandi bola, matras empuk &amp; mainan ramah balita
                      </p>
                    </figcaption>
                  </figure>

                  {/* Foto 2: Meja Resepsionis (Kotak) */}
                  <figure className="fasilitas-masonry-card fasilitas-masonry-card--square">
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.27.24_2__2128d973.jpeg"
                      alt="Meja Resepsionis yang Ramah Sunat Nano"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="fasilitas-masonry-img"
                    />
                    <figcaption className="fasilitas-bento-caption">
                      <p className="font-heading text-base font-bold text-white">
                        Meja Resepsionis yang Ramah
                      </p>
                      <p className="text-xs text-white/90">
                        Sambutan hangat &amp; pendaftaran cepat tanpa antre lama
                      </p>
                    </figcaption>
                  </figure>

                  {/* Foto 3: Eksterior Klinik Tampak Depan (Memanjang) */}
                  <figure className="fasilitas-masonry-card fasilitas-masonry-card--tall">
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.27.21_9e07ccb1.jpeg"
                      alt="Eksterior Klinik Tampak Depan Sunat Nano"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="fasilitas-masonry-img"
                    />
                    <figcaption className="fasilitas-bento-caption">
                      <p className="font-heading text-lg font-bold text-white">
                        Eksterior Klinik (Tampak Depan)
                      </p>
                      <p className="text-xs sm:text-sm text-white/90">
                        Lokasi strategis dengan papan nama jelas &amp; akses parkir mudah
                      </p>
                    </figcaption>
                  </figure>

                  {/* Foto 4: Ruang Tunggu yang Nyaman (Kotak) */}
                  <figure className="fasilitas-masonry-card fasilitas-masonry-card--square">
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.27.23_66b9f533.jpeg"
                      alt="Ruang Tunggu yang Nyaman Sunat Nano"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="fasilitas-masonry-img"
                    />
                    <figcaption className="fasilitas-bento-caption">
                      <p className="font-heading text-base font-bold text-white">
                        Ruang Tunggu yang Nyaman
                      </p>
                      <p className="text-xs text-white/90">
                        Bersih, ber-AC, dan penuh mural ceria untuk keluarga
                      </p>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </section>

            {/* 3. BAGIAN KEUNGGULAN (3 KARTU IKON + TEKS) */}
            <section className="border-t border-[#E2E8F0]/80 bg-transparent py-12 sm:py-16">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  <article className="rounded-3xl border border-[#BFDBFE] bg-white p-7 text-center shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-1">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EBF5FD] text-3xl">
                      🎮
                    </div>
                    <h2 className="mt-4 font-heading text-xl font-bold text-[#0F2942]">
                      Area Bermain Luas
                    </h2>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#475569]">
                      Anak bisa main PS, mainan, atau balok sehingga suasana tetap ceria dan bebas
                      rasa takut.
                    </p>
                  </article>

                  <article className="rounded-3xl border border-[#FDE68A] bg-white p-7 text-center shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-1">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFFBEB] text-3xl">
                      🛋️
                    </div>
                    <h2 className="mt-4 font-heading text-xl font-bold text-[#0F2942]">
                      Ruang Tunggu Nyaman
                    </h2>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#475569]">
                      Aman, bersih, dan ada AC agar Ayah, Bunda, dan buah hati merasa betah seperti
                      di rumah.
                    </p>
                  </article>

                  <article className="rounded-3xl border border-[#FDBA74] bg-white p-7 text-center shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-1">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF7ED] text-3xl">
                      🚗
                    </div>
                    <h2 className="mt-4 font-heading text-xl font-bold text-[#0F2942]">
                      Akses Mudah
                    </h2>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#475569]">
                      Lokasi strategis dan parkir luas sehingga kunjungan keluarga ke klinik jauh
                      lebih praktis.
                    </p>
                  </article>
                </div>
              </div>
            </section>

            {/* 4. CTA BANNER: JADWALKAN KUNJUNGAN ANDA */}
            <section className="border-t border-[#E2E8F0]/80 bg-white/45 py-12 sm:py-16">
              <div className="mx-auto max-w-5xl px-4 sm:px-6">
                <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#BFDBFE] bg-gradient-to-r from-[#EBF5FD] via-[#FFFBEB] to-[#FFF7ED] p-8 text-center shadow-sm md:flex-row md:text-left sm:p-10">
                  <div className="max-w-xl">
                    <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0F2942]">
                      Jadwalkan Kunjungan Anda
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-[#475569]">
                      Konsultasikan kebutuhan khitan si kecil atau jadwalkan survei fasilitas klinik
                      bersama admin kami.
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppLink(
                      'Halo Admin Sunat Nano, saya ingin menjadwalkan kunjungan dan melihat fasilitas klinik.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-[#22C55E] px-7 py-3.5 font-heading text-base font-bold text-white shadow-md hover:bg-[#16A34A] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Hubungi via WhatsApp</span>
                  </a>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="typo-footer border-t-4 border-t-[#F2B029] bg-[#0F2942] text-white">
        <div className="mx-auto max-w-6xl px-4 pt-14 pb-28 md:pb-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand & Tagline */}
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-2.5 shadow-sm">
                {!mascotError ? (
                  <img
                    src={ASSETS.mascotLogo}
                    alt="Logo Sunat Nano Circumcision"
                    width={44}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setMascotError(true)}
                    className="h-11 w-11 rounded-xl object-cover border border-[#E2E8F0]"
                  />
                ) : (
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#489BE2] font-heading font-semibold text-white">
                    SN
                  </span>
                )}
                <SunatNanoWordmark
                  className="text-xl sm:text-2xl"
                  showCircumcision
                  circumcisionClassName="text-xs sm:text-sm"
                />
              </div>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E2E8F0]">
                Sunat Canggih &amp; Modern untuk Anak Indonesia. Metode tanpa jahitan, bius tanpa
                jarum suntik, dan pendampingan dokter yang ramah anak.
              </p>

              <a
                href="/kontak.html"
                className="typo-cta mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-[#489BE2] px-5 py-2.5 text-sm text-white hover:bg-[#3182CE] transition-colors"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Reservasi Jadwal</span>
              </a>
            </div>

            {/* Menu Links */}
            <div className="md:col-span-3">
              <h3 className="font-heading text-base font-semibold text-[#F2B029]">Navigasi</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E2E8F0]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-[#F2B029] transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateCustomRoute('/blog');
                    }}
                    className="hover:text-[#F2B029] transition-colors"
                  >
                    Blog &amp; Artikel
                  </a>
                </li>
              </ul>
            </div>

            {/* Kontak & Sosmed */}
            <div className="md:col-span-4">
              <h3 className="font-heading text-base font-semibold text-[#F2B029]">
                Hubungi Kami
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#E2E8F0]">
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#489BE2]" />
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F2B029] transition-colors tabular-nums font-semibold"
                  >
                    WhatsApp Admin: {WHATSAPP_CONFIG.displayNumber}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#F2B029]" />
                  <span>halo@sunatnano.id</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                  <span>Cabang Bangkalan · Surabaya · Sidoarjo (Klinik &amp; Home Visit)</span>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-semibold text-[#CBD5E1]">
                <a
                  href="https://www.instagram.com/sunat_nano_circumcision/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram @sunat_nano_circumcision
                </a>
                <span aria-hidden="true">·</span>
                <span>TikTok @nano.circumcision</span>
                <span aria-hidden="true">·</span>
                <span>FB @Sunat_nano_circumcision</span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/15 pt-8 text-sm text-[#CBD5E1]">
            <p>© {new Date().getFullYear()} Sunat Nano Circumcision. Seluruh hak cipta dilindungi.</p>
            <p className="inline-flex items-center gap-1.5">
              <HeartHandshake className="h-4 w-4 text-[#F97316]" />
              <span>Sunat Anak Modern · Tenang untuk Orang Tua, Ceria untuk Si Kecil</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Tombol Melayang Konsultasi WhatsApp */}
      <button
        type="button"
        onClick={() => openConsultation()}
        aria-label="Konsultasi Gratis via WhatsApp"
        className="floating-wa-btn fixed bottom-24 right-4 md:bottom-5 md:right-5 z-40 rounded-full bg-[#25D366] text-sm sm:text-base font-bold text-white shadow-lg hover:bg-[#1EBE5D] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        {/* GANTI DENGAN GAMBAR MASKOT KUCING ANDA (PNG Transparan) */}
        <img
          src="/assets/aistudio/Jumping_Cat_with_Red_Race_Car-removebg-preview_82478ce4.png"
          alt="Maskot Kucing Sunat Nano"
          width={45}
          height={45}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="maskot-btn"
        />
        <span className="hidden sm:inline">Konsultasi Gratis</span>
      </button>

      {/* Sticky Bottom Navigation Bar Khusus Mobile (Instagram-Style) */}
      <MobileBottomNav />

      {/* Pop-up Modal Konsultasi Gratis via WhatsApp */}
      <WhatsAppModal
        isOpen={waModalOpen}
        onClose={() => setWaModalOpen(false)}
        contextTopic={waContextTopic}
      />

      {/* Modal Brosur Pricelist Resmi */}
      <PricelistModal
        isOpen={pricelistModalOpen}
        onClose={() => setPricelistModalOpen(false)}
        onConsult={(topic) => openConsultation(topic)}
      />
    </div>
  );

  if (hasMapsApiKey && !quotaExceeded) {
    return (
      <APIProvider apiKey={GOOGLE_MAPS_API_KEY} language="id" region="ID">
        <PlacesDataSync onData={setBranchesData} />
        {appShell}
      </APIProvider>
    );
  }

  return appShell;
}
