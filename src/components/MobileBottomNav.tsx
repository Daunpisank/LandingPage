import React, { useEffect, useState } from 'react';
import { Home, Image as ImageIcon, MessageCircle, Phone, Stethoscope } from 'lucide-react';
import { buildWhatsAppLink } from '../data/clinicData';

function normalizePathname(pathname: string): string {
  const lower = pathname.toLowerCase();
  if (lower.length > 1) {
    return lower.replace(/\/+$/, '');
  }
  return lower || '/';
}

export const MobileBottomNav: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );

  useEffect(() => {
    const syncPath = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
    };

    syncPath();
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  const isBeranda = currentPath === '/' || currentPath === '/index.html';
  const isLayanan = currentPath === '/layanan.html' || currentPath === '/layanan';
  const isGaleri = currentPath === '/galeri.html' || currentPath === '/galeri';
  const isKontak = currentPath === '/kontak.html' || currentPath === '/kontak';

  const whatsappReservationUrl = buildWhatsAppLink(
    'Halo Admin Sunat Nano, saya ingin melakukan reservasi jadwal sunat.'
  );

  return (
    <nav
      aria-label="Navigasi Bawah Seluler"
      className="pb-safe fixed bottom-0 inset-x-0 z-50 w-full border-t border-[#E2E8F0] bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] md:hidden"
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-end px-1 pb-1.5">
        {/* 1. Beranda */}
        <a
          href="/"
          aria-current={isBeranda ? 'page' : undefined}
          className={`relative flex h-full flex-col items-center justify-center gap-0.5 transition-colors ${
            isBeranda
              ? 'text-[#1D6FB8]'
              : 'text-[#64748B] hover:text-[#1D6FB8]'
          }`}
        >
          {isBeranda && (
            <span
              aria-hidden="true"
              className="absolute top-0 h-0.5 w-8 rounded-b-full bg-gradient-to-r from-[#489BE2] to-[#F2B029]"
            />
          )}
          <Home
            className="h-5 w-5"
            strokeWidth={isBeranda ? 2.4 : 1.9}
            aria-hidden="true"
          />
          <span
            className={`text-[10px] leading-tight ${
              isBeranda ? 'font-bold text-[#1D6FB8]' : 'font-semibold'
            }`}
          >
            Beranda
          </span>
        </a>

        {/* 2. Layanan */}
        <a
          href="/layanan.html"
          aria-current={isLayanan ? 'page' : undefined}
          className={`relative flex h-full flex-col items-center justify-center gap-0.5 transition-colors ${
            isLayanan
              ? 'text-[#1D6FB8]'
              : 'text-[#64748B] hover:text-[#1D6FB8]'
          }`}
        >
          {isLayanan && (
            <span
              aria-hidden="true"
              className="absolute top-0 h-0.5 w-8 rounded-b-full bg-gradient-to-r from-[#489BE2] to-[#F2B029]"
            />
          )}
          <Stethoscope
            className="h-5 w-5"
            strokeWidth={isLayanan ? 2.4 : 1.9}
            aria-hidden="true"
          />
          <span
            className={`text-[10px] leading-tight ${
              isLayanan ? 'font-bold text-[#1D6FB8]' : 'font-semibold'
            }`}
          >
            Layanan
          </span>
        </a>

        {/* 3. Reservasi (Tombol Tengah Menonjol ke WhatsApp) */}
        <a
          href={whatsappReservationUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Reservasi via WhatsApp"
          className="group flex flex-col items-center justify-end pb-0.5"
        >
          <span className="-mt-6 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F2B029] bg-gradient-to-br from-[#489BE2] to-[#1D6FB8] text-white shadow-[0_6px_14px_rgba(29,111,184,0.35)] ring-4 ring-white transition-transform duration-150 group-active:scale-95">
            <MessageCircle className="h-5 w-5" strokeWidth={2.3} aria-hidden="true" />
          </span>
          <span className="mt-1 text-[10px] font-bold leading-tight text-[#0B4F6C]">
            Reservasi
          </span>
        </a>

        {/* 4. Galeri */}
        <a
          href="/galeri.html"
          aria-current={isGaleri ? 'page' : undefined}
          className={`relative flex h-full flex-col items-center justify-center gap-0.5 transition-colors ${
            isGaleri
              ? 'text-[#1D6FB8]'
              : 'text-[#64748B] hover:text-[#1D6FB8]'
          }`}
        >
          {isGaleri && (
            <span
              aria-hidden="true"
              className="absolute top-0 h-0.5 w-8 rounded-b-full bg-gradient-to-r from-[#489BE2] to-[#F2B029]"
            />
          )}
          <ImageIcon
            className="h-5 w-5"
            strokeWidth={isGaleri ? 2.4 : 1.9}
            aria-hidden="true"
          />
          <span
            className={`text-[10px] leading-tight ${
              isGaleri ? 'font-bold text-[#1D6FB8]' : 'font-semibold'
            }`}
          >
            Galeri
          </span>
        </a>

        {/* 5. Kontak */}
        <a
          href="/kontak.html"
          aria-current={isKontak ? 'page' : undefined}
          className={`relative flex h-full flex-col items-center justify-center gap-0.5 transition-colors ${
            isKontak
              ? 'text-[#1D6FB8]'
              : 'text-[#64748B] hover:text-[#1D6FB8]'
          }`}
        >
          {isKontak && (
            <span
              aria-hidden="true"
              className="absolute top-0 h-0.5 w-8 rounded-b-full bg-gradient-to-r from-[#489BE2] to-[#F2B029]"
            />
          )}
          <Phone
            className="h-5 w-5"
            strokeWidth={isKontak ? 2.4 : 1.9}
            aria-hidden="true"
          />
          <span
            className={`text-[10px] leading-tight ${
              isKontak ? 'font-bold text-[#1D6FB8]' : 'font-semibold'
            }`}
          >
            Kontak
          </span>
        </a>
      </div>
    </nav>
  );
};
