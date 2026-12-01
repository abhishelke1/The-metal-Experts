/**
 * Post-build Static SEO, Multilingual hreflang, Pre-rendered Metadata & Sitemap Generator.
 * Runs automatically after `vite build` so every /en/*, /mr/*, and /hi/* URL has crawlable
 * static HTML with exact <title>, <meta description>, canonical, hreflang, OG tags, and JSON-LD.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVICES } from '../src/data/services.js';
import { PROJECT_ITEMS } from '../src/data/projects.js';
import { PAGES_COPY } from '../src/data/pages.js';
import { FABRICATION_GUIDES } from '../src/data/guides.js';
import { CAMPAIGN_LANDINGS } from '../src/data/campaigns.js';
import { UI_TRANSLATIONS } from '../src/i18n/ui.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const SITE_URL = (process.env.VITE_SITE_URL || 'https://themetalexperts.in').replace(/\/$/, '');
const GSC_TOKEN = (process.env.VITE_GSC_VERIFICATION || '').trim();
const LANGS = ['en', 'mr', 'hi'];

const LOCALES = {
  en: { htmlLang: 'en', ogLocale: 'en_IN' },
  mr: { htmlLang: 'mr', ogLocale: 'mr_IN' },
  hi: { htmlLang: 'hi', ogLocale: 'hi_IN' },
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildLocalBusinessSchema(lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: 'THE METAL EXPERTS',
    url: `${SITE_URL}/${lang}`,
    telephone: '+919579492852',
    email: 'boradegokul154@gmail.com',
    sameAs: ['https://www.instagram.com/the_metalexperts/'],
    image: `${SITE_URL}/brand/og-default.jpg`,
    logo: `${SITE_URL}/brand/tme-logo-light.png`,
    founder: { '@type': 'Person', name: 'Mr. Gokul Borade' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nashik',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    areaServed: { '@type': 'City', name: 'Nashik' },
    inLanguage: lang,
  };
}

function collectRoutesForLanguage(lang) {
  const copy = PAGES_COPY[lang];
  const ui = UI_TRANSLATIONS[lang];

  const staticRoutes = [
    { subPath: '', title: copy.home.seoTitle, description: copy.home.seoDescription },
    { subPath: 'about', title: copy.about.seoTitle, description: copy.about.seoDescription },
    {
      subPath: 'services',
      title: copy.servicesIndex.seoTitle,
      description: copy.servicesIndex.seoDescription,
    },
    {
      subPath: 'projects',
      title: copy.projectsIndex.seoTitle,
      description: copy.projectsIndex.seoDescription,
    },
    {
      subPath: 'residential-fabrication',
      title: copy.residential.seoTitle,
      description: copy.residential.seoDescription,
    },
    {
      subPath: 'commercial-industrial-fabrication',
      title: copy.industrial.seoTitle,
      description: copy.industrial.seoDescription,
    },
    {
      subPath: 'partnerships',
      title: copy.partnerships.seoTitle,
      description: copy.partnerships.seoDescription,
    },
    {
      subPath: 'contact',
      title: copy.contact.seoTitle,
      description: copy.contact.seoDescription,
    },
    {
      subPath: 'request-quote',
      title: copy.quotePage.seoTitle,
      description: copy.quotePage.seoDescription,
    },
    {
      subPath: 'guides',
      title: copy.guidesIndex.seoTitle,
      description: copy.guidesIndex.seoDescription,
    },
    {
      subPath: 'privacy-policy',
      title: `${ui.privacy.title} | THE METAL EXPERTS`,
      description: ui.privacy.intro,
    },
  ];

  const serviceRoutes = SERVICES.map((srv) => ({
    subPath: `services/${srv.slug}`,
    title: srv[lang].seoTitle,
    description: srv[lang].seoDescription,
  }));

  const projectRoutes = PROJECT_ITEMS.map((prj) => ({
    subPath: `projects/${prj.slug}`,
    title: `${prj[lang].title} | THE METAL EXPERTS Nashik`,
    description: prj[lang].description,
  }));

  const guideRoutes = FABRICATION_GUIDES.map((g) => ({
    subPath: `guides/${g.slug}`,
    title: `${g[lang].title} | THE METAL EXPERTS`,
    description: g[lang].summary,
  }));

  const campaignRoutes = CAMPAIGN_LANDINGS.map((c) => ({
    subPath: `nashik/${c.slug}`,
    title: c[lang].seoTitle,
    description: c[lang].seoDescription,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...projectRoutes,
    ...guideRoutes,
    ...campaignRoutes,
  ];
}

function injectHeadTags(baseHtml, { lang, subPath, title, description }) {
  const routePath = subPath ? `/${lang}/${subPath}` : `/${lang}`;
  const canonical = `${SITE_URL}${routePath}`;
  const ogImage = `${SITE_URL}/brand/og-default.jpg`;

  const hreflangLinks = [
    ...LANGS.map((l) => {
      const altPath = subPath ? `/${l}/${subPath}` : `/${l}`;
      return `    <link rel="alternate" hreflang="${l}" href="${SITE_URL}${altPath}" />`;
    }),
    `    <link rel="alternate" hreflang="x-default" href="${SITE_URL}${subPath ? `/en/${subPath}` : '/en'}" />`,
  ].join('\n');

  const gscMeta = GSC_TOKEN
    ? `\n    <meta name="google-site-verification" content="${escapeHtml(GSC_TOKEN)}" />`
    : '';

  const schemaJson = JSON.stringify([buildLocalBusinessSchema(lang)]);

  let html = baseHtml.replace(/<html lang="[^"]*">/, `<html lang="${LOCALES[lang].htmlLang}">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${ogImage}" />`
  );

  const injectedBlock = `
    <link rel="canonical" href="${canonical}" />
${hreflangLinks}
    <meta property="og:url" content="${canonical}" />
    <meta property="og:locale" content="${LOCALES[lang].ogLocale}" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${ogImage}" />${gscMeta}
    <script type="application/ld+json" data-tme-jsonld="true">${schemaJson}</script>
  </head>`;

  return html.replace('</head>', injectedBlock);
}

function run() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    console.error('dist/index.html not found. Run vite build first.');
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const sitemapEntries = [];

  for (const lang of LANGS) {
    const routes = collectRoutesForLanguage(lang);
    for (const route of routes) {
      const rendered = injectHeadTags(baseHtml, {
        lang,
        subPath: route.subPath,
        title: route.title,
        description: route.description,
      });

      const relDir = route.subPath ? path.join(lang, route.subPath) : lang;
      const folderOut = path.join(distDir, relDir);
      fs.mkdirSync(folderOut, { recursive: true });
      fs.writeFileSync(path.join(folderOut, 'index.html'), rendered, 'utf8');

      // Also write flat .html for cleanUrls compatibility on Vercel
      const flatHtmlPath = path.join(distDir, `${relDir}.html`);
      fs.mkdirSync(path.dirname(flatHtmlPath), { recursive: true });
      fs.writeFileSync(flatHtmlPath, rendered, 'utf8');

      if (lang === 'en') {
        const loc = route.subPath ? `${SITE_URL}/en/${route.subPath}` : `${SITE_URL}/en`;
        const alternates = LANGS.map((l) => {
          const href = route.subPath ? `${SITE_URL}/${l}/${route.subPath}` : `${SITE_URL}/${l}`;
          return `    <xhtml:link rel="alternate" hreflang="${l}" href="${href}" />`;
        });
        alternates.push(
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${loc}" />`
        );
        sitemapEntries.push({ loc, alternates });
      }
    }
  }

  // Also expand sitemap entries so mr and hi URLs appear as first-class <url> entries
  const allUrlNodes = [];
  for (const baseEntry of sitemapEntries) {
    const sub = baseEntry.loc.replace(`${SITE_URL}/en`, '');
    for (const lang of LANGS) {
      const loc = `${SITE_URL}/${lang}${sub}`;
      allUrlNodes.push(
        `  <url>\n    <loc>${loc}</loc>\n${baseEntry.alternates.join('\n')}\n    <changefreq>monthly</changefreq>\n    <priority>${sub === '' ? '1.0' : sub.startsWith('/services') || sub.startsWith('/nashik') ? '0.9' : '0.8'}</priority>\n  </url>`
      );
    }
  }

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${allUrlNodes.join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

  console.log(
    `[postbuild-seo] Generated ${sitemapEntries.length * LANGS.length} localized static pages, sitemap.xml, and robots.txt.`
  );
}

run();
