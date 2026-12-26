import { useEffect } from 'react';
import { seo } from '../data/data';

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Dynamic document.head SEO updater powered directly from src/data/data.js.
 */
export default function SeoHead() {
  useEffect(() => {
    document.title = seo.title;

    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'keywords', seo.keywords);
    upsertMeta('name', 'author', seo.author);
    upsertMeta('name', 'theme-color', seo.themeColor);

    upsertLink('canonical', seo.canonicalUrl);

    const absoluteOgImage = seo.ogImage
      ? new URL(seo.ogImage, window.location.origin).href
      : undefined;

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', seo.canonicalUrl);
    upsertMeta('property', 'og:locale', 'en_US');
    upsertMeta('property', 'og:image', absoluteOgImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', absoluteOgImage);

    const lb = seo.localBusiness;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': ['LocalBusiness', 'EducationalOrganization'],
      name: lb.name,
      alternateName: lb.bengaliName,
      description: lb.description,
      url: lb.url,
      telephone: lb.telephone,
      email: lb.email,
      priceRange: lb.priceRange,
      image: absoluteOgImage,
      address: {
        '@type': 'PostalAddress',
        ...lb.address,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: lb.geo.latitude,
        longitude: lb.geo.longitude,
      },
      openingHours: lb.openingHours,
      sameAs: lb.sameAs,
    };

    let script = document.getElementById('dams-localbusiness-jsonld');
    if (!script) {
      script = document.createElement('script');
      script.id = 'dams-localbusiness-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }, []);

  return null;
}
