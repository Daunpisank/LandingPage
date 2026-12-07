import { useEffect } from 'react';
import { PAGE_SEO_META, SEO_SITE, type SeoPageId } from '../data/seoConfig';

interface SeoHeadProps {
  pageId: SeoPageId;
}

function upsertMetaTag(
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
  if (el.getAttribute('content') !== content) {
    el.setAttribute('content', content);
  }
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  if (link.getAttribute('href') !== href) {
    link.setAttribute('href', href);
  }
}

function upsertFavicon(): void {
  let icon = document.head.querySelector<HTMLLinkElement>('link[rel="icon"][href="/favicon.png"]');
  if (!icon) {
    icon = document.createElement('link');
    icon.setAttribute('rel', 'icon');
    icon.setAttribute('type', 'image/png');
    icon.setAttribute('sizes', '96x96');
    icon.setAttribute('href', '/favicon.png');
    document.head.appendChild(icon);
  }
}

/**
 * Non-visual SEO head synchronizer.
 * Static meta tags & JSON-LD remain embedded inside each *.html <head>
 * for instant crawlability; this component keeps runtime document head consistent.
 */
export function SeoHead({ pageId }: SeoHeadProps): null {
  useEffect(() => {
    upsertFavicon();
    const meta = PAGE_SEO_META[pageId];
    if (!meta) return;

    if (document.title !== meta.title) {
      document.title = meta.title;
    }

    upsertCanonical(meta.canonicalUrl);
    upsertMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    upsertMetaTag('meta[name="robots"]', 'name', 'robots', meta.robots);

    upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
    upsertMetaTag('meta[property="og:locale"]', 'property', 'og:locale', SEO_SITE.locale);
    upsertMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SEO_SITE.brandName);
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', meta.canonicalUrl);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', meta.ogImage);
    upsertMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', meta.ogImageAlt);

    upsertMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    upsertMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      meta.description
    );
    upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', meta.ogImage);
    upsertMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', meta.ogImageAlt);
  }, [pageId]);

  return null;
}
