import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PAGES_COPY } from '../data/pages';
import { SERVICES } from '../data/services';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MediaSlot } from '../components/MediaSlot';
import {
  PhoneActionLink,
  PrimaryQuoteButton,
  WhatsAppActionLink,
} from '../components/ActionButtons';
import { SectionDivider } from '../components/SectionDivider';
import { SeoHead } from '../components/SeoHead';

export function IndustrialPage() {
  const { lang, ui } = useI18n();
  const copy = (PAGES_COPY[lang] || PAGES_COPY.en).industrial;

  const industrialServices = SERVICES.filter(
    (s) => s.segment === 'industrial' || s.segment === 'both'
  );

  const breadcrumbs = [
    { name: ui.breadcrumbs.home, url: buildPath(lang) },
    { name: ui.nav.industrial, url: buildPath(lang, 'commercial-industrial-fabrication') },
  ];

  return (
    <>
      <SeoHead
        title={copy.seoTitle}
        description={copy.seoDescription}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-steel-grid text-warm-100 py-14 lg:py-18 border-b border-graphite-700">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <Breadcrumbs items={breadcrumbs} theme="dark" />
            <span className="font-mono text-xs uppercase tracking-widest text-spark-400 font-semibold block">
              {copy.eyebrow}
            </span>
            <h1 className="display-heading font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight">
              {copy.heading}
            </h1>
            <p className="text-base sm:text-lg text-steel-300 leading-relaxed max-w-2xl">
              {copy.intro}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <PrimaryQuoteButton to={`${buildPath(lang, 'request-quote')}?service=industrial-sheds`}>
                {ui.ctas.requestQuote}
              </PrimaryQuoteButton>
              <WhatsAppActionLink
                message={SERVICES[0][lang]?.whatsappMessage || SERVICES[0].en.whatsappMessage}
                label={ui.ctas.whatsappUs}
                trackingContext="industrial_page"
                variant="solid"
              />
              <PhoneActionLink trackingContext="industrial_page" theme="dark" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <MediaSlot
              slotId="industrial-sheds"
              alt={copy.heading}
              theme="dark"
              aspectClass="aspect-[4/3]"
              priority
            />
          </div>
        </div>
      </section>

      <SectionDivider from="dark" to="light" />

      <section className="bg-drafting-grid py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-graphite-900 text-warm-100 border border-graphite-700 p-6 sm:p-8">
            <h2 className="display-heading font-display text-2xl sm:text-3xl font-bold mb-6">
              {copy.capabilitiesHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {copy.capabilities.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 p-4 border border-graphite-700 bg-graphite-950"
                >
                  <Check className="w-5 h-5 text-spark-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-steel-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industrialServices.map((srv) => {
              const s = srv[lang] || srv.en;
              return (
                <article
                  key={srv.slug}
                  className="bg-warm-50 border border-warm-rule hover:border-graphite-900 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <MediaSlot
                      slotId={srv.mediaId}
                      alt={s.title}
                      theme="light"
                      aspectClass="aspect-[4/3]"
                      className="border-0 border-b border-warm-rule"
                    />
                    <div className="p-5 space-y-2">
                      <span className="font-mono text-[11px] uppercase text-spark-text font-semibold">
                        {srv.index} · {s.category}
                      </span>
                      <h3 className="display-heading font-display text-2xl font-bold text-graphite-900">
                        {s.title}
                      </h3>
                      <p className="text-sm text-steel-600 leading-relaxed">{s.summary}</p>
                    </div>
                  </div>
                  <div className="px-5 py-4 border-t border-warm-rule flex items-center justify-between gap-2">
                    <Link
                      to={buildPath(lang, `services/${srv.slug}`)}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-graphite-900 hover:text-spark-text"
                    >
                      <span>{ui.ctas.viewDetails}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <WhatsAppActionLink
                      message={s.whatsappMessage}
                      label={ui.whatsapp.floatingLabel}
                      trackingContext={`industrial_${srv.slug}`}
                      variant="outline-light"
                      className="!px-3 !py-1.5 !text-xs"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
