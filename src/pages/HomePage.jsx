import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { PAGES_COPY } from '../data/pages';
import { SERVICES } from '../data/services';
import { PROJECT_ITEMS } from '../data/projects';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { BrandLogo } from '../components/BrandLogo';
import { MediaSlot } from '../components/MediaSlot';
import {
  EmailActionLink,
  PhoneActionLink,
  PrimaryQuoteButton,
  SecondaryLinkButton,
  WhatsAppActionLink,
} from '../components/ActionButtons';
import { SectionDivider } from '../components/SectionDivider';
import { InstagramSection } from '../components/InstagramSection';
import { SeoHead } from '../components/SeoHead';

export function HomePage() {
  const { lang, ui } = useI18n();
  const copy = (PAGES_COPY[lang] || PAGES_COPY.en).home;

  const spotlightServices = [SERVICES[0], SERVICES[3]]; // Industrial Sheds & Custom Gates
  const showcaseProjects = PROJECT_ITEMS.slice(0, 4);

  return (
    <>
      <SeoHead title={copy.seoTitle} description={copy.seoDescription} />

      {/* =====================================================================
          HERO: Asymmetric Graphite Steel Plate Composition
      ===================================================================== */}
      <section className="bg-steel-grid text-warm-100 border-b border-graphite-700 overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="lg:col-span-7 space-y-6"
            >
              {/* Brand Identity & Logo Plate */}
              <div className="inline-flex flex-col sm:flex-row sm:items-center gap-4 border border-graphite-700 bg-graphite-950/90 p-3.5 pr-5 chamfer-tr">
                <BrandLogo variant="dark" className="w-36 sm:w-40" />
                <div className="sm:border-l sm:border-graphite-700 sm:pl-4 space-y-1">
                  <span className="font-mono text-[11px] tracking-widest uppercase text-spark-400 block font-semibold">
                    {ui.brand.tagline}
                  </span>
                  <span className="font-mono text-xs text-steel-300 block">
                    {copy.hero.eyebrow}
                  </span>
                </div>
              </div>

              <h1 className="display-heading font-display text-4xl sm:text-5xl lg:text-[64px] font-extrabold uppercase leading-[0.98] tracking-tight text-warm-100">
                {copy.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-steel-300 leading-relaxed max-w-2xl">
                {copy.hero.subheadline}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <PrimaryQuoteButton to={buildPath(lang, 'request-quote')}>
                  {copy.hero.primaryCta}
                </PrimaryQuoteButton>
                <SecondaryLinkButton to={buildPath(lang, 'projects')} theme="dark">
                  {copy.hero.secondaryCta}
                </SecondaryLinkButton>
                <WhatsAppActionLink
                  message={ui.whatsapp.headerMessage}
                  label={ui.ctas.whatsappUs}
                  trackingContext="hero"
                  variant="outline-dark"
                />
              </div>
            </motion.div>

            {/* Right Asymmetric Visual Plate */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
              className="lg:col-span-5"
            >
              <div className="relative">
                <div
                  className="hidden sm:block absolute -top-2 -right-2 w-12 h-12 border-t-2 border-r-2 border-spark-500 pointer-events-none"
                  aria-hidden="true"
                />
                <MediaSlot
                  slotId="hero-workshop"
                  alt="THE METAL EXPERTS workshop and steel fabrication in Nashik"
                  theme="dark"
                  aspectClass="aspect-[4/3] lg:aspect-[5/4]"
                  priority
                  showSizeNote
                />
              </div>
            </motion.div>
          </div>

          {/* Stamped Steel Specification Strip */}
          <div className="mt-10 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 border border-graphite-700 bg-graphite-950">
            {copy.hero.specStrip.map((item, index) => (
              <div
                key={item.label}
                className={`p-4 ${
                  index < 3 ? 'border-b lg:border-b-0 lg:border-r border-graphite-800' : ''
                } ${index % 2 === 0 ? 'border-r lg:border-r border-graphite-800' : ''}`}
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-spark-400 block mb-1">
                  {item.label}
                </span>
                <span className="font-display text-base sm:text-lg font-bold text-warm-100">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider from="dark" to="light" />

      {/* =====================================================================
          01 / FEATURED SERVICES — Editorial Spotlight + Indexed Steel Ledger
      ===================================================================== */}
      <section className="bg-drafting-grid py-16 lg:py-22">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-widest text-spark-text font-semibold block mb-2">
                {copy.servicesSection.eyebrow}
              </span>
              <h2 className="display-heading font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-graphite-900">
                {copy.servicesSection.heading}
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right space-y-3">
              <p className="text-sm sm:text-base text-steel-600 text-left lg:text-right">
                {copy.servicesSection.intro}
              </p>
              <Link
                to={buildPath(lang, 'services')}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold text-graphite-900 hover:text-spark-text underline underline-offset-4"
              >
                <span>{ui.ctas.viewAllServices}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Two Spotlight Feature Plates (Asymmetric Visual Anchors) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            {spotlightServices.map((srv) => {
              const s = srv[lang] || srv.en;
              return (
                <article
                  key={srv.slug}
                  className="group bg-warm-50 border border-warm-rule hover:border-graphite-900 transition-colors flex flex-col"
                >
                  <Link to={buildPath(lang, `services/${srv.slug}`)} className="block">
                    <MediaSlot
                      slotId={srv.mediaId}
                      alt={s.title}
                      theme="light"
                      aspectClass="aspect-[16/10]"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs uppercase tracking-wider text-spark-text font-semibold">
                          {srv.index} · {s.category}
                        </span>
                      </div>
                      <h3 className="display-heading font-display text-2xl sm:text-3xl font-bold text-graphite-900 mb-2">
                        <Link
                          to={buildPath(lang, `services/${srv.slug}`)}
                          className="hover:text-spark-text transition-colors"
                        >
                          {s.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-steel-600 leading-relaxed">{s.summary}</p>
                    </div>

                    <div className="pt-4 border-t border-warm-rule flex flex-wrap items-center justify-between gap-3">
                      <Link
                        to={buildPath(lang, `services/${srv.slug}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-graphite-900 hover:text-spark-text"
                      >
                        <span>{ui.ctas.viewDetails}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(s.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('whatsapp_click', { context: `home_spotlight_${srv.slug}` })
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D6B44] hover:underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{ui.ctas.whatsappUs}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Complete 8-Service Steel Specification Index */}
          <div className="border-t-2 border-graphite-900 bg-warm-50 border-x border-b border-warm-rule">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-warm-rule">
              {SERVICES.map((srv, idx) => {
                const s = srv[lang] || srv.en;
                return (
                  <div
                    key={srv.slug}
                    className={`p-5 sm:p-6 flex items-start justify-between gap-4 border-b border-warm-rule ${
                      idx >= SERVICES.length - 2 ? 'md:border-b-0' : ''
                    } hover:bg-warm-100/70 transition-colors`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-spark-text">
                          {srv.index}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-steel-500">
                          {s.category}
                        </span>
                      </div>
                      <h3 className="display-heading font-display text-xl sm:text-2xl font-bold text-graphite-900">
                        <Link
                          to={buildPath(lang, `services/${srv.slug}`)}
                          className="hover:text-spark-text transition-colors"
                        >
                          {s.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-steel-600 leading-relaxed">{s.summary}</p>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0 pt-1">
                      <Link
                        to={buildPath(lang, `services/${srv.slug}`)}
                        aria-label={`${ui.ctas.viewDetails}: ${s.title}`}
                        className="w-9 h-9 border border-warm-rule hover:border-graphite-900 hover:bg-graphite-900 hover:text-warm-100 flex items-center justify-center transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02 / CUSTOMER SEGMENTS — Homeowners, Industrial, Dealers & Contractors
      ===================================================================== */}
      <section className="bg-warm-200 border-y border-warm-rule py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-spark-text font-semibold block mb-2">
              {copy.segmentsSection.eyebrow}
            </span>
            <h2 className="display-heading font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-graphite-900 mb-3">
              {copy.segmentsSection.heading}
            </h2>
            <p className="text-base text-steel-600 leading-relaxed">
              {copy.segmentsSection.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border border-graphite-900 bg-warm-50 divide-y lg:divide-y-0 lg:divide-x divide-graphite-900">
            {copy.segmentsSection.cards.map((card, i) => (
              <div
                key={card.slug}
                className={`p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                  i === 1 ? 'bg-graphite-900 text-warm-100' : ''
                }`}
              >
                <div className="space-y-3">
                  <span
                    className={`font-mono text-[11px] uppercase tracking-widest block font-semibold ${
                      i === 1 ? 'text-spark-400' : 'text-spark-text'
                    }`}
                  >
                    {card.tag}
                  </span>
                  <h3 className="display-heading font-display text-2xl sm:text-3xl font-bold">
                    {card.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      i === 1 ? 'text-steel-300' : 'text-steel-600'
                    }`}
                  >
                    {card.desc}
                  </p>
                </div>

                <Link
                  to={buildPath(lang, card.slug)}
                  className={`inline-flex items-center gap-2 font-bold text-sm underline underline-offset-4 ${
                    i === 1
                      ? 'text-spark-400 hover:text-warm-100'
                      : 'text-graphite-900 hover:text-spark-text'
                  }`}
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider from="stone" to="dark" />

      {/* =====================================================================
          03 / SELECTED PROJECTS SHOWCASE (Asymmetric 12-Col Gallery Preview)
      ===================================================================== */}
      <section className="bg-graphite-900 text-warm-100 py-16 lg:py-22">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-widest text-spark-400 font-semibold block mb-2">
                {copy.projectsSection.eyebrow}
              </span>
              <h2 className="display-heading font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight">
                {copy.projectsSection.heading}
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-3 lg:text-right">
              <p className="text-sm text-steel-300 text-left lg:text-right">
                {copy.projectsSection.intro}
              </p>
              <Link
                to={buildPath(lang, 'projects')}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-spark-400 hover:text-warm-100 underline underline-offset-4"
              >
                <span>{ui.ctas.viewGallery}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {showcaseProjects.map((project, index) => {
              const p = project[lang] || project.en;
              // Asymmetric span rhythm: 7 + 5 on row 1, 5 + 7 on row 2
              const colSpan =
                index === 0 || index === 3 ? 'md:col-span-7' : 'md:col-span-5';

              return (
                <article
                  key={project.slug}
                  className={`${colSpan} group border border-graphite-700 bg-graphite-950 flex flex-col`}
                >
                  <Link to={buildPath(lang, `projects/${project.slug}`)} className="block">
                    <MediaSlot
                      slotId={project.mediaId}
                      alt={p.title}
                      theme="dark"
                      aspectClass="aspect-[16/10]"
                    />
                  </Link>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-spark-400">
                          {project.slotCode} · {p.categoryLabel}
                        </span>
                        <span className="font-mono text-[11px] text-steel-400">{p.location}</span>
                      </div>
                      <h3 className="display-heading font-display text-2xl font-bold text-warm-100 mb-2">
                        <Link
                          to={buildPath(lang, `projects/${project.slug}`)}
                          className="hover:text-spark-400 transition-colors"
                        >
                          {p.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-steel-300 leading-relaxed">{p.description}</p>
                    </div>

                    <div className="pt-3 border-t border-graphite-800 flex flex-wrap items-center justify-between gap-3">
                      <Link
                        to={buildPath(lang, `projects/${project.slug}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-warm-100 hover:text-spark-400"
                      >
                        <span>{ui.ctas.viewDetails}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(p.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('project_inquiry_click', { project: project.slug })
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4CC38A] hover:underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{ui.ctas.whatsappUs}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          04 / FABRICATION PROCESS OVERVIEW — 5-Step Datum Sequence
      ===================================================================== */}
      <section className="bg-graphite-950 text-warm-100 border-t border-graphite-800 py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-spark-400 font-semibold block mb-2">
              {copy.processSection.eyebrow}
            </span>
            <h2 className="display-heading font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight">
              {copy.processSection.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-graphite-700">
            {copy.processSection.steps.map((step) => (
              <div
                key={step.num}
                className="pt-6 pb-4 lg:pr-6 border-b lg:border-b-0 lg:border-r last:border-r-0 border-graphite-800 lg:pl-5 first:lg:pl-0"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-sm font-bold text-spark-400">{step.num}</span>
                  <span className="h-px flex-1 bg-graphite-700" aria-hidden="true" />
                </div>
                <h3 className="display-heading font-display text-xl font-bold text-warm-100 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-steel-300 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider from="dark" to="light" />

      {/* =====================================================================
          05 / REASONS TO WORK WITH THE COMPANY (Brand Values Matrix)
      ===================================================================== */}
      <section className="bg-warm-100 py-16 lg:py-22">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-spark-text font-semibold block">
                {copy.whySection.eyebrow}
              </span>
              <h2 className="display-heading font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-graphite-900">
                {copy.whySection.heading}
              </h2>
              <div className="pt-4">
                <BrandLogo variant="light" className="w-52" />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border border-graphite-900 bg-warm-50 divide-y sm:divide-y-0 sm:divide-x divide-graphite-900">
              {copy.whySection.principles.map((item, idx) => (
                <div
                  key={item.title}
                  className={`p-6 sm:p-7 ${idx < 2 ? 'sm:border-b border-graphite-900' : ''} ${
                    idx % 2 === 1 ? 'sm:border-l border-graphite-900' : ''
                  }`}
                >
                  <span className="font-mono text-xs font-bold text-spark-text block mb-2">
                    0{idx + 1}
                  </span>
                  <h3 className="display-heading font-display text-2xl font-bold text-graphite-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-steel-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          06 / INSTAGRAM PROJECT HIGHLIGHTS
      ===================================================================== */}
      <InstagramSection sectionCopy={copy.instagramSection} />

      {/* =====================================================================
          FINAL CONVERSION BAND
      ===================================================================== */}
      <section className="bg-steel-grid text-warm-100 py-16 lg:py-20 border-t border-graphite-700">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-graphite-700 bg-graphite-950 p-7 sm:p-10 lg:p-12 chamfer-corners flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-spark-400 font-semibold block">
                {copy.finalCta.eyebrow}
              </span>
              <h2 className="display-heading font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight">
                {copy.finalCta.heading}
              </h2>
              <p className="text-base text-steel-300 leading-relaxed">{copy.finalCta.body}</p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <PrimaryQuoteButton to={buildPath(lang, 'request-quote')}>
                {ui.ctas.requestQuote}
              </PrimaryQuoteButton>
              <WhatsAppActionLink
                message={ui.whatsapp.headerMessage}
                label={ui.ctas.whatsappUs}
                trackingContext="home_final_cta"
                variant="solid"
              />
              <PhoneActionLink trackingContext="home_final_cta" theme="dark" />
              <EmailActionLink trackingContext="home_final_cta" theme="dark" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
