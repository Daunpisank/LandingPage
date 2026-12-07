import React, { useEffect } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { SEO_SITE } from '../data/seoConfig';
import {
  LOCATION_PAGE_LIST,
  type LocationPageData,
} from '../data/locationPagesData';

interface LocationPageProps {
  location: LocationPageData;
  onNavigate?: (path: string) => void;
}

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

export const LocationPage: React.FC<LocationPageProps> = ({ location, onNavigate }) => {
  const canonicalUrl = `${SEO_SITE.domain}${location.routePath}`;
  const ogImageUrl = `${SEO_SITE.domain}${location.image}`;
  const whatsappUrl = `https://wa.me/${location.whatsappNumber}?text=${encodeURIComponent(
    location.whatsappPrefill
  )}`;

  useEffect(() => {
    document.title = location.seoTitle;
    upsertCanonical(canonicalUrl);
    upsertMeta('meta[name="description"]', 'name', 'description', location.seoDescription);
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', location.seoTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', location.seoDescription);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', location.imageAlt);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', location.seoTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', location.seoDescription);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
    upsertMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', location.imageAlt);

    const schemaPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'MedicalClinic',
          '@id': `${canonicalUrl}#clinic`,
          name: location.clinicName,
          url: canonicalUrl,
          image: ogImageUrl,
          description: location.seoDescription,
          telephone: location.phoneInternational,
          email: SEO_SITE.email,
          priceRange: SEO_SITE.priceRange,
          openingHours: location.openingHoursSchema,
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: [
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
                'Sunday',
              ],
              opens: '08:00',
              closes: '20:00',
            },
          ],
          address: {
            '@type': 'PostalAddress',
            streetAddress: location.streetAddress,
            addressLocality: location.cityName,
            addressRegion: 'Jawa Timur',
            postalCode: location.postalCode,
            addressCountry: 'ID',
          },
          areaServed: location.coverageAreas,
          hasMap: location.mapDirectUrl,
          sameAs: SEO_SITE.sameAs,
          parentOrganization: {
            '@type': 'Organization',
            '@id': `${SEO_SITE.domain}/#organization`,
            name: SEO_SITE.brandName,
            url: `${SEO_SITE.domain}/`,
          },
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
              name: 'Cabang',
              item: `${SEO_SITE.domain}/cabang.html`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: `Sunat ${location.cityName}`,
              item: canonicalUrl,
            },
          ],
        },
      ],
    };

    const scriptId = 'dynamic-seo-jsonld-location';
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
  }, [canonicalUrl, location, ogImageUrl]);

  const otherLocations = LOCATION_PAGE_LIST.filter((item) => item.slug !== location.slug);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <div className="pt-28 pb-20 sm:pt-32">
      {/* Hero / Header Lokasi */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-[#475569]">
          <a href="/index.html" className="font-semibold text-[#0B4F6C] hover:underline">
            Beranda
          </a>
          <span aria-hidden="true">›</span>
          <a href="/cabang.html" className="font-semibold text-[#0B4F6C] hover:underline">
            Cabang
          </a>
          <span aria-hidden="true">›</span>
          <span className="font-semibold text-[#0F2942]">Sunat {location.cityName}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EBF5FD] px-4 py-1.5 font-heading text-xs font-bold uppercase tracking-wider text-[#0B4F6C] border border-[#BAE6FD]">
              <MapPin className="h-3.5 w-3.5 text-[#0284C7]" />
              Cabang Resmi · {location.cityName}, {location.regionLabel}
            </span>

            <h1 className="typo-h1 mt-4 text-[#0F2942]">{location.h1}</h1>
            <p className="mt-3 font-heading text-lg font-semibold text-[#0B4F6C]">
              {location.subtitle}
            </p>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#334155]">
              {location.introParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Tombol CTA WhatsApp & Reservasi */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-[#22C55E] px-7 py-3.5 font-heading text-base font-bold text-white shadow-lg shadow-[#22C55E]/25 transition-all hover:bg-[#16A34A] hover:-translate-y-0.5"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Chat WhatsApp Cabang {location.cityName}</span>
              </a>
              <a
                href={`/kontak.html?cabang=${encodeURIComponent(location.cityName)}`}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border-2 border-[#489BE2] bg-white/90 px-6 py-3.5 font-heading text-base font-bold text-[#0B4F6C] shadow-sm transition-all hover:bg-[#EBF5FD]"
              >
                <CalendarCheck className="h-5 w-5 text-[#489BE2]" />
                <span>Reservasi Online</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border-2 border-[#BAE6FD] bg-white/90 p-2 shadow-xl shadow-[#0F2942]/10">
              <img
                src={location.image}
                alt={location.imageAlt}
                width={640}
                height={480}
                loading="eager"
                decoding="async"
                className="h-72 w-full rounded-2xl object-cover sm:h-80"
              />
              <div className="flex items-center justify-between gap-3 px-3 py-3 text-sm">
                <span className="font-heading font-bold text-[#0F2942]">{location.clinicName}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#16A34A]">
                  <ShieldCheck className="h-4 w-4" /> Steril &amp; Ramah Anak
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Alamat, Keunggulan & Google Maps Embed */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Kartu Informasi Klinik */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#BAE6FD] bg-white/90 p-6 shadow-md backdrop-blur-sm">
              <h2 className="font-heading text-xl font-bold text-[#0F2942]">
                Informasi Klinik {location.cityName}
              </h2>
              <ul className="mt-4 space-y-4 text-sm leading-relaxed text-[#334155]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" />
                  <div>
                    <p className="font-bold text-[#0F2942]">Alamat Lengkap</p>
                    <p>{location.fullAddress}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" />
                  <div>
                    <p className="font-bold text-[#0F2942]">Jam Operasional</p>
                    <p>{location.openingHoursLabel}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                  <div>
                    <p className="font-bold text-[#0F2942]">WhatsApp &amp; Telepon Resmi</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#0B4F6C] hover:underline"
                    >
                      {location.phoneDisplay}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Jangkauan Layanan &amp; Home Visit
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {location.coverageAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-[#F0F9FF] px-3 py-1 text-xs font-semibold text-[#0B4F6C] border border-[#BAE6FD]/80"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#BAE6FD] bg-white/90 p-6 shadow-md backdrop-blur-sm">
              <h2 className="font-heading text-xl font-bold text-[#0F2942]">
                Keunggulan di Cabang {location.cityName}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#334155]">
                {location.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/metode.html"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0284C7] hover:underline"
                >
                  Lihat Metode &amp; Harga <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/fasilitas.html"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B4F6C] hover:underline"
                >
                  Lihat Fasilitas <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#BAE6FD] bg-white/90 p-4 shadow-md backdrop-blur-sm">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#0F2942]">
                    Peta Lokasi Sunat Nano {location.cityName}
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Klik tombol di samping untuk membuka navigasi langsung di Google Maps.
                  </p>
                </div>
                <a
                  href={location.mapDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#EBF5FD] px-3.5 py-2 text-xs font-bold text-[#0B4F6C] border border-[#BAE6FD] hover:bg-[#489BE2] hover:text-white transition-colors"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="relative min-h-[360px] flex-1 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9]">
                <iframe
                  title={`Peta Lokasi ${location.clinicName}`}
                  src={location.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[360px] w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cabang Lain & Tautan Blog */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-[#BAE6FD] bg-white/85 p-6 sm:p-8 shadow-sm backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#0F2942]">
                Lokasi Cabang Sunat Nano Lainnya
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Kami hadir di 3 kota utama Jawa Timur dan melayani Home Visit ke rumah.
              </p>
            </div>
            <a
              href="/blog"
              onClick={(e) => handleLinkClick(e, '/blog')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FFF7ED] px-4 py-2.5 font-heading text-sm font-bold text-[#EA580C] border border-[#FDBA74] hover:bg-[#FFEDD5] transition-colors"
            >
              Baca Artikel Panduan Sunat <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {otherLocations.map((other) => (
              <a
                key={other.slug}
                href={other.routePath}
                onClick={(e) => handleLinkClick(e, other.routePath)}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 transition-all hover:border-[#489BE2] hover:shadow-md"
              >
                <div>
                  <p className="font-heading text-base font-bold text-[#0F2942] group-hover:text-[#0284C7]">
                    {other.h1}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B] line-clamp-1">{other.streetAddress}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-[#489BE2] transition-transform group-hover:translate-x-1" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
