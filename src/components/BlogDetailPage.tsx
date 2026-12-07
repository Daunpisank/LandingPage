import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  User,
} from 'lucide-react';
import { BLOG_ARTICLES, getBlogArticleBySlug } from '../data/blogData';
import { SEO_SITE } from '../data/seoConfig';

interface BlogDetailPageProps {
  slug: string;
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

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ slug, onNavigate }) => {
  const article = getBlogArticleBySlug(slug);

  useEffect(() => {
    if (!article) {
      document.title = 'Artikel Tidak Ditemukan | Blog Sunat Nano';
      return;
    }

    const canonicalUrl = `${SEO_SITE.domain}/blog/${article.slug}`;
    const imageUrl = `${SEO_SITE.domain}${article.thumbnail}`;

    document.title = article.seoTitle;
    upsertCanonical(canonicalUrl);
    upsertMeta('meta[name="description"]', 'name', 'description', article.seoDescription);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'article');
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', article.seoTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', article.seoDescription);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl);
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', article.thumbnailAlt);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', article.seoTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', article.seoDescription);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);
    upsertMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', article.thumbnailAlt);

    const schemaPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          '@id': `${canonicalUrl}#article`,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl,
          },
          headline: article.title,
          description: article.seoDescription,
          image: [imageUrl],
          datePublished: article.datePublished,
          dateModified: article.datePublished,
          inLanguage: 'id-ID',
          articleSection: article.category,
          author: {
            '@type': 'Organization',
            name: article.author,
            url: `${SEO_SITE.domain}/`,
          },
          publisher: {
            '@type': 'Organization',
            name: SEO_SITE.brandName,
            url: `${SEO_SITE.domain}/`,
            logo: {
              '@type': 'ImageObject',
              url: SEO_SITE.logoUrl,
            },
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SEO_SITE.domain}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SEO_SITE.domain}/blog` },
            { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
          ],
        },
      ],
    };

    const scriptId = 'dynamic-seo-jsonld-blog-detail';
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
  }, [article]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  if (!article) {
    return (
      <div className="pt-32 pb-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <div className="rounded-3xl border border-[#BAE6FD] bg-white/92 p-10 shadow-md">
            <h1 className="font-heading text-2xl font-bold text-[#0F2942] sm:text-3xl">
              Artikel Tidak Ditemukan
            </h1>
            <p className="mt-3 text-sm text-[#475569]">
              Maaf, artikel yang Anda cari tidak tersedia atau telah dipindahkan.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <a
                href="/blog"
                onClick={(e) => handleLinkClick(e, '/blog')}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#489BE2] px-6 py-3 font-heading text-sm font-bold text-white hover:bg-[#3182CE]"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Daftar Artikel
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const otherArticles = BLOG_ARTICLES.filter((item) => item.slug !== article.slug);
  const whatsappUrl = `https://wa.me/${SEO_SITE.whatsappNumber}?text=${encodeURIComponent(
    `Halo Sunat Nano, saya baru membaca artikel "${article.title}" dan ingin konsultasi jadwal sunat.`
  )}`;

  return (
    <div className="pt-28 pb-20 sm:pt-32">
      <article className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-[#475569]">
          <a href="/index.html" className="font-semibold text-[#0B4F6C] hover:underline">
            Beranda
          </a>
          <span aria-hidden="true">›</span>
          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, '/blog')}
            className="font-semibold text-[#0B4F6C] hover:underline"
          >
            Blog
          </a>
          <span aria-hidden="true">›</span>
          <span className="font-semibold text-[#0F2942] line-clamp-1">{article.title}</span>
        </nav>

        <a
          href="/blog"
          onClick={(e) => handleLinkClick(e, '/blog')}
          className="mb-5 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-[#0284C7] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Semua Artikel
        </a>

        {/* Header Artikel */}
        <header className="rounded-3xl border border-[#BAE6FD] bg-white/92 p-6 shadow-md backdrop-blur-sm sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
            <span className="rounded-full bg-[#EBF5FD] px-3 py-1 text-[#0B4F6C] border border-[#BAE6FD]">
              {article.category}
            </span>
            <a
              href={article.relatedLocationPath}
              onClick={(e) => handleLinkClick(e, article.relatedLocationPath)}
              className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-3 py-1 text-[#92400E] hover:bg-[#FDE68A]"
            >
              <MapPin className="h-3 w-3" />
              {article.cityTag}
            </a>
          </div>

          <h1 className="typo-h1 mt-4 text-[#0F2942]">{article.title}</h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-[#E2E8F0] pb-5 text-xs font-semibold text-[#64748B] sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-[#0B4F6C]" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#489BE2]" />
              <time dateTime={article.datePublished}>{article.dateLabel}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#EA580C]" />
              {article.readTime}
            </span>
          </div>

          <figure className="mt-6 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
            <img
              src={article.thumbnail}
              alt={article.thumbnailAlt}
              width={900}
              height={500}
              loading="eager"
              decoding="async"
              className="max-h-[420px] w-full object-cover"
            />
          </figure>

          {/* Konten Utama */}
          <div className="mt-7 space-y-8 text-base leading-relaxed text-[#334155]">
            <p className="text-lg font-semibold leading-relaxed text-[#1E293B]">{article.intro}</p>

            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="font-heading text-2xl font-bold text-[#0B4F6C] leading-snug">
                  {section.heading}
                </h2>

                {section.paragraphs?.map((text, pIdx) => (
                  <p key={pIdx}>{text}</p>
                ))}

                {section.subheadings?.map((sub, sIdx) => (
                  <div key={sIdx} className="rounded-2xl bg-[#F8FCFF] p-5 border border-[#E0F2FE]">
                    <h3 className="font-heading text-lg font-bold text-[#0F2942]">{sub.title}</h3>
                    <div className="mt-2 space-y-2 text-sm sm:text-base text-[#334155]">
                      {sub.paragraphs.map((p, spIdx) => (
                        <p key={spIdx}>{p}</p>
                      ))}
                    </div>
                  </div>
                ))}

                {section.bullets && (
                  <ul className="space-y-2.5 pl-1">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#22C55E]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.image && (
                  <figure className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
                    <img
                      src={section.image.src}
                      alt={section.image.alt}
                      width={860}
                      height={460}
                      loading="lazy"
                      decoding="async"
                      className="max-h-[380px] w-full object-cover"
                    />
                    <figcaption className="px-4 py-2.5 text-center text-xs text-[#64748B]">
                      {section.image.caption}
                    </figcaption>
                  </figure>
                )}
              </section>
            ))}
          </div>
        </header>

        {/* CTA Banner di Bawah Artikel */}
        <section className="mt-8 rounded-3xl border-2 border-[#BAE6FD] bg-gradient-to-br from-[#EBF5FD] via-white to-[#FFF7ED] p-6 shadow-md sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <h2 className="font-heading text-xl font-bold text-[#0F2942] sm:text-2xl">
                Siap Menjadwalkan Sunat Nyaman untuk Buah Hati?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Konsultasikan pilihan metode Bipolar atau Nano Klemp bersama tim{' '}
                <a
                  href={article.relatedLocationPath}
                  onClick={(e) => handleLinkClick(e, article.relatedLocationPath)}
                  className="font-bold text-[#0B4F6C] underline"
                >
                  {article.relatedLocationLabel}
                </a>{' '}
                atau lihat seluruh layanan kami.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`/kontak.html?cabang=${encodeURIComponent(article.cityTag)}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#489BE2] px-5 py-3 font-heading text-sm font-bold text-white shadow-md hover:bg-[#3182CE] transition-colors"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Kontak &amp; Reservasi</span>
              </a>
              <a
                href="/layanan.html"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#BAE6FD] bg-white px-5 py-3 font-heading text-sm font-bold text-[#0B4F6C] hover:bg-[#EBF5FD] transition-colors"
              >
                <span>Lihat Layanan</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#22C55E] px-5 py-3 font-heading text-sm font-bold text-white shadow-md hover:bg-[#16A34A] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* Artikel Lainnya */}
        {otherArticles.length > 0 && (
          <section className="mt-10">
            <h2 className="font-heading text-xl font-bold text-[#0F2942]">Artikel Terkait Lainnya</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {otherArticles.map((other) => {
                const path = `/blog/${other.slug}`;
                return (
                  <a
                    key={other.id}
                    href={path}
                    onClick={(e) => handleLinkClick(e, path)}
                    className="group flex flex-col justify-between rounded-2xl border border-[#BAE6FD] bg-white/90 p-5 shadow-sm transition-all hover:border-[#489BE2] hover:shadow-md"
                  >
                    <div>
                      <span className="text-xs font-bold text-[#0284C7]">{other.category}</span>
                      <h3 className="mt-1.5 font-heading text-base font-bold text-[#0F2942] group-hover:text-[#0284C7]">
                        {other.title}
                      </h3>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0B4F6C]">
                      Baca artikel <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                );
              })}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};
