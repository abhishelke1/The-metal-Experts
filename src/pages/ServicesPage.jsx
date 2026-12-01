import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PAGES_COPY } from '../data/pages';
import { SERVICES } from '../data/services';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MediaSlot } from '../components/MediaSlot';
import { PrimaryQuoteButton, WhatsAppActionLink } from '../components/ActionButtons';
import { SectionDivider } from '../components/SectionDivider';
import { SeoHead } from '../components/SeoHead';

export function ServicesPage() {
  const { lang, ui } = useI18n();
  const pageCopy = (PAGES_COPY[lang] || PAGES_COPY.en).servicesIndex;

  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: ui.breadcrumbs.services, url: buildPath(lang, 'services') },
  ];

  return (
    <>
      <SeoHead
        title={pageCopy.seoTitle}
        description={pageCopy.seoDescription}
        breadcrumbs={breadcrumbs}
      />

      {/* Header Band */}
      <section className="bg-steel-grid text-warm-100 py-14 lg:py-18 border-b border-graphite-700">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} theme="dark" />
          <span className="font-mono text-xs uppercase tracking-widest text-spark-400 font-semibold block mb-2">
            {pageCopy.eyebrow}
          </span>
          <h1 className="display-heading font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight max-w-4xl mb-4">
            {pageCopy.heading}
          </h1>
          <p className="text-base sm:text-lg text-steel-300 max-w-3xl leading-relaxed">
            {pageCopy.intro}
          </p>
        </div>
      </section>

      <SectionDivider from="dark" to="light" />

      {/* Alternating Editorial Service Rows (Not repetitive rounded cards) */}
      <section className="bg-drafting-grid py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {SERVICES.map((srv, idx) => {
            const s = srv[lang] || srv.en;
            const isReversed = idx % 2 === 1;

            return (
              <article
                key={srv.slug}
                className="bg-warm-50 border border-graphite-900 grid grid-cols-1 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                  } border-b lg:border-b-0 border-graphite-900`}
                >
                  <Link to={buildPath(lang, `services/${srv.slug}`)} className="block h-full group">
                    <MediaSlot
                      slotId={srv.mediaId}
                      alt={s.title}
                      theme="light"
                      aspectClass="aspect-[4/3] lg:h-full"
                      className="border-0"
                    />
                  </Link>
                </div>

                <div className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 ${isReversed ? 'lg:order-1' : ''}`}>
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-warm-rule pb-3">
                      <span className="font-mono text-xs font-bold uppercase tracking-widest text-spark-text">
                        {srv.index} / {s.category}
                      </span>
                      <Link
                        to={buildPath(lang, `services/${srv.slug}`)}
                        className="font-mono text-xs uppercase tracking-wider text-graphite-900 hover:text-spark-text underline underline-offset-4"
                      >
                        {ui.ctas.viewDetails}
                      </Link>
                    </div>

                    <h2 className="display-heading font-display text-3xl sm:text-4xl font-extrabold text-graphite-900">
                      <Link
                        to={buildPath(lang, `services/${srv.slug}`)}
                        className="hover:text-spark-text transition-colors"
                      >
                        {s.title}
                      </Link>
                    </h2>

                    <p className="text-base text-steel-600 leading-relaxed">{s.description}</p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {s.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-2 text-sm text-graphite-900">
                          <Check className="w-4 h-4 text-spark-text mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-warm-rule flex flex-wrap items-center gap-3">
                    <PrimaryQuoteButton to={`${buildPath(lang, 'request-quote')}?service=${srv.slug}`}>
                      {ui.ctas.requestQuote}
                    </PrimaryQuoteButton>
                    <WhatsAppActionLink
                      message={s.whatsappMessage}
                      label={ui.ctas.whatsappUs}
                      trackingContext={`service_dir_${srv.slug}`}
                      variant="solid"
                    />
                    <Link
                      to={buildPath(lang, `services/${srv.slug}`)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-graphite-900 hover:text-spark-text px-3 py-2"
                    >
                      <span>{ui.ctas.viewDetails}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
