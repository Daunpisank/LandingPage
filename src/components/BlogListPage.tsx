import React, { useEffect } from 'react';
import { ArrowRight, BookOpen, Calendar, Clock, MapPin } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogData';
import { SEO_SITE } from '../data/seoConfig';

interface BlogListPageProps {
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

export const BlogListPage: React.FC<BlogListPageProps> = ({ onNavigate }) => {
  const canonicalUrl = `${SEO_SITE.domain}/blog`;
  const pageTitle = 'Blog & Artikel Panduan Sunat Anak | Sunat Nano';
  const pageDescription =
    'Kumpulan artikel edukasi orang tua tentang persiapan sunat, metode Nano Klemp & Bipolar, serta perawatan pasca sunat di Bangkalan, Surabaya, dan Sidoarjo.';

  useEffect(() => {
    document.title = pageTitle;
    upsertCanonical(canonicalUrl);
    upsertMeta('meta[name="description"]', 'name', 'description', pageDescription);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', pageTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', pageDescription);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', SEO_SITE.defaultOgImage);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', pageTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', pageDescription);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', SEO_SITE.defaultOgImage);

    const schemaPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Blog',
          '@id': `${canonicalUrl}#blog`,
          url: canonicalUrl,
          name: 'Blog Sunat Nano Circumcision',
          description: pageDescription,
          inLanguage: 'id-ID',
          publisher: {
            '@type': 'Organization',
            name: SEO_SITE.brandName,
            url: `${SEO_SITE.domain}/`,
            logo: {
              '@type': 'ImageObject',
              url: SEO_SITE.logoUrl,
            },
          },
          blogPost: BLOG_ARTICLES.map((a) => ({
            '@type': 'BlogPosting',
            headline: a.title,
            url: `${SEO_SITE.domain}/blog/${a.slug}`,
            datePublished: a.datePublished,
            image: `${SEO_SITE.domain}${a.thumbnail}`,
            description: a.excerpt,
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SEO_SITE.domain}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: canonicalUrl },
          ],
        },
      ],
    };

    const scriptId = 'dynamic-seo-jsonld-blog-list';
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
  }, [canonicalUrl, pageDescription, pageTitle]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <div className="pt-28 pb-20 sm:pt-32">
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-[#475569]">
          <a href="/index.html" className="font-semibold text-[#0B4F6C] hover:underline">
            Beranda
          </a>
          <span aria-hidden="true">›</span>
          <span className="font-semibold text-[#0F2942]">Blog &amp; Artikel</span>
        </nav>

        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EBF5FD] px-4 py-1.5 font-heading text-xs font-bold uppercase tracking-wider text-[#0B4F6C] border border-[#BAE6FD]">
            <BookOpen className="h-3.5 w-3.5 text-[#0284C7]" />
            Blog Edukasi Orang Tua
          </span>
          <h1 className="typo-h1 mt-4 text-[#0F2942]">Artikel &amp; Panduan Sunat Modern</h1>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            Baca informasi terpercaya seputar persiapan mental anak, keunggulan metode modern tanpa
            jahitan, serta panduan perawatan pasca sunat dari tim medis Sunat Nano di Bangkalan,
            Surabaya, dan Sidoarjo.
          </p>
        </div>

        {/* Grid Artikel */}
        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {BLOG_ARTICLES.map((article) => {
            const detailPath = `/blog/${article.slug}`;
            return (
              <article
                key={article.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#BAE6FD] bg-white/92 shadow-md shadow-[#0F2942]/5 transition-all duration-200 hover:-translate-y-1 hover:border-[#489BE2] hover:shadow-xl"
              >
                <a
                  href={detailPath}
                  onClick={(e) => handleLinkClick(e, detailPath)}
                  className="relative block overflow-hidden bg-[#EBF5FD]"
                >
                  <img
                    src={article.thumbnail}
                    alt={article.thumbnailAlt}
                    width={640}
                    height={380}
                    loading="lazy"
                    decoding="async"
                    className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:h-64"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#F2B029] px-3 py-1 font-heading text-xs font-bold text-[#0F2942] shadow-sm">
                    <MapPin className="h-3 w-3" />
                    {article.cityTag}
                  </span>
                </a>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#64748B]">
                    <span className="rounded-md bg-[#EBF5FD] px-2.5 py-1 text-[#0B4F6C]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#489BE2]" />
                      <time dateTime={article.datePublished}>{article.dateLabel}</time>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#EA580C]" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="mt-3 font-heading text-xl font-bold leading-snug text-[#0F2942] group-hover:text-[#0284C7] transition-colors">
                    <a href={detailPath} onClick={(e) => handleLinkClick(e, detailPath)}>
                      {article.title}
                    </a>
                  </h2>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569]">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                    <a
                      href={detailPath}
                      onClick={(e) => handleLinkClick(e, detailPath)}
                      className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-[#0284C7] hover:text-[#0B4F6C]"
                    >
                      <span>Baca Selengkapnya</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                    <a
                      href={article.relatedLocationPath}
                      onClick={(e) => handleLinkClick(e, article.relatedLocationPath)}
                      className="text-xs font-bold text-[#64748B] hover:text-[#0B4F6C] hover:underline"
                    >
                      Cabang {article.cityTag}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Tautan Halaman Lokasi */}
        <div className="mt-12 rounded-3xl border border-[#BAE6FD] bg-white/85 p-6 sm:p-8 shadow-sm backdrop-blur-sm">
          <h2 className="font-heading text-lg font-bold text-[#0F2942]">
            Cari Klinik Sunat Nano Terdekat?
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Kunjungi halaman informasi lengkap alamat, peta, dan jadwal masing-masing cabang:
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="/sunat-bangkalan"
              onClick={(e) => handleLinkClick(e, '/sunat-bangkalan')}
              className="rounded-xl bg-[#EBF5FD] px-4 py-2.5 font-heading text-sm font-bold text-[#0B4F6C] border border-[#BAE6FD] hover:bg-[#489BE2] hover:text-white transition-colors"
            >
              📍 Sunat Bangkalan
            </a>
            <a
              href="/sunat-surabaya"
              onClick={(e) => handleLinkClick(e, '/sunat-surabaya')}
              className="rounded-xl bg-[#EBF5FD] px-4 py-2.5 font-heading text-sm font-bold text-[#0B4F6C] border border-[#BAE6FD] hover:bg-[#489BE2] hover:text-white transition-colors"
            >
              📍 Sunat Surabaya
            </a>
            <a
              href="/sunat-sidoarjo"
              onClick={(e) => handleLinkClick(e, '/sunat-sidoarjo')}
              className="rounded-xl bg-[#EBF5FD] px-4 py-2.5 font-heading text-sm font-bold text-[#0B4F6C] border border-[#BAE6FD] hover:bg-[#489BE2] hover:text-white transition-colors"
            >
              📍 Sunat Sidoarjo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
