import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { LANGUAGE_LABELS, SITE } from '../config/site';
import { useI18n } from '../i18n/I18nContext';
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
  buildServiceSchema,
  getCanonicalAndAlternates,
} from '../utils/seo';
import { trackPageView } from '../utils/analytics';

function upsertMeta(selector, attrs, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, extraAttrs, href) {
  const attrSelector = Object.entries(extraAttrs)
    .map(([k, v]) => `[${k}="${v}"]`)
    .join('');
  let el = document.head.querySelector(`link[rel="${rel}"]${attrSelector}`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    Object.entries(extraAttrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  ogImage = SITE.defaultOgImage,
  breadcrumbs = [],
  serviceSchema = null,
  noIndex = false,
}) {
  const { pathname } = useLocation();
  const { lang } = useI18n();

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const { canonical, alternates, xDefault, gscVerification } = getCanonicalAndAlternates(pathname);
    const fullOgImage = ogImage.startsWith('http') ? ogImage : `${SITE.url}${ogImage}`;
    const ogLocale = LANGUAGE_LABELS[lang]?.ogLocale || 'en_IN';

    document.title = title;

    upsertMeta('meta[name="description"]', { name: 'description' }, description);
    upsertMeta(
      'meta[name="robots"]',
      { name: 'robots' },
      noIndex ? 'noindex, nofollow' : 'index, follow'
    );

    if (gscVerification) {
      upsertMeta(
        'meta[name="google-site-verification"]',
        { name: 'google-site-verification' },
        gscVerification
      );
    }

    upsertLink('canonical', {}, canonical);
    alternates.forEach((alt) => {
      upsertLink('alternate', { hreflang: alt.hrefLang }, alt.href);
    });
    upsertLink('alternate', { hreflang: 'x-default' }, xDefault);

    // Open Graph & Twitter tags
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, title);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, description);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonical);
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale' }, ogLocale);
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, fullOgImage);
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, title);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description);
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, fullOgImage);

    // Structured Data (LocalBusiness + Breadcrumbs + Optional Service)
    const schemas = [buildLocalBusinessSchema(lang)];
    if (breadcrumbs.length > 0) {
      schemas.push(buildBreadcrumbSchema(breadcrumbs));
    }
    if (serviceSchema) {
      schemas.push(
        buildServiceSchema({
          lang,
          name: serviceSchema.name,
          description: serviceSchema.description,
          url: canonical,
        })
      );
    }

    let ldScript = document.head.querySelector('script[data-tme-jsonld="true"]');
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.type = 'application/ld+json';
      ldScript.setAttribute('data-tme-jsonld', 'true');
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(schemas);

    trackPageView(pathname, title);
  }, [title, description, ogImage, pathname, lang, breadcrumbs, serviceSchema, noIndex]);

  return null;
}
