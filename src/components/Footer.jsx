import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, MessageCircle, Phone, UserCheck } from 'lucide-react';
import { BUSINESS, SOCIAL } from '../config/site';
import { SERVICES } from '../data/services';
import { CAMPAIGN_LANDINGS } from '../data/campaigns';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { BrandLogo } from './BrandLogo';

export function Footer({ onOpenConsent, minimal = false }) {
  const { lang, ui } = useI18n();
  const waUrl = buildWhatsAppUrl(ui.whatsapp.floatingMessage);

  return (
    <footer className="bg-graphite-950 text-warm-100 border-t border-graphite-700">
      {!minimal && (
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Link to={buildPath(lang)} className="inline-block" aria-label={ui.brand.name}>
                <BrandLogo variant="dark" className="w-56" />
              </Link>
              <p className="text-sm text-steel-300 leading-relaxed max-w-sm">
                {ui.footer.summary}
              </p>

              {/* Brand Values Strip */}
              <div className="flex flex-wrap gap-2 pt-1">
                {ui.brand.values.map((val) => (
                  <span
                    key={val}
                    className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider border border-graphite-700 bg-graphite-900 text-steel-300"
                  >
                    {val}
                  </span>
                ))}
              </div>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2 space-y-3">
              <h2 className="font-display text-sm font-bold uppercase tracking-widest text-spark-400">
                {ui.footer.quickLinksTitle}
              </h2>
              <ul className="space-y-2 text-sm text-steel-300">
                <li>
                  <Link to={buildPath(lang)} className="hover:text-warm-100 transition-colors">
                    {ui.nav.home}
                  </Link>
                </li>
                <li>
                  <Link to={buildPath(lang, 'about')} className="hover:text-warm-100 transition-colors">
                    {ui.nav.about}
                  </Link>
                </li>
                <li>
                  <Link to={buildPath(lang, 'projects')} className="hover:text-warm-100 transition-colors">
                    {ui.nav.projects}
                  </Link>
                </li>
                <li>
                  <Link
                    to={buildPath(lang, 'residential-fabrication')}
                    className="hover:text-warm-100 transition-colors"
                  >
                    {ui.nav.residential}
                  </Link>
                </li>
                <li>
                  <Link
                    to={buildPath(lang, 'commercial-industrial-fabrication')}
                    className="hover:text-warm-100 transition-colors"
                  >
                    {ui.nav.industrial}
                  </Link>
                </li>
                <li>
                  <Link to={buildPath(lang, 'partnerships')} className="hover:text-warm-100 transition-colors">
                    {ui.nav.partnerships}
                  </Link>
                </li>
                <li>
                  <Link to={buildPath(lang, 'guides')} className="hover:text-warm-100 transition-colors">
                    {ui.nav.guides}
                  </Link>
                </li>
                <li>
                  <Link to={buildPath(lang, 'request-quote')} className="hover:text-spark-400 font-semibold transition-colors">
                    {ui.nav.quote}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Core Services Column */}
            <div className="lg:col-span-3 space-y-3">
              <h2 className="font-display text-sm font-bold uppercase tracking-widest text-spark-400">
                {ui.footer.servicesTitle}
              </h2>
              <ul className="space-y-2 text-sm text-steel-300">
                {SERVICES.map((srv) => (
                  <li key={srv.slug}>
                    <Link
                      to={buildPath(lang, `services/${srv.slug}`)}
                      className="hover:text-warm-100 transition-colors"
                    >
                      {srv[lang]?.shortTitle || srv.en.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact & Nashik Specialties Column */}
            <div className="lg:col-span-3 space-y-4">
              <h2 className="font-display text-sm font-bold uppercase tracking-widest text-spark-400">
                {ui.footer.contactTitle}
              </h2>

              <div className="space-y-2.5 text-sm text-steel-300">
                <p className="flex items-start gap-2.5">
                  <UserCheck className="w-4 h-4 text-spark-500 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-warm-100 font-medium">{ui.brand.ownerName}</strong>
                    <span className="block text-xs text-steel-400">{ui.brand.ownerLabel}</span>
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-spark-500 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="text-warm-100 block">{ui.brand.locationValue}</span>
                    <span className="text-xs text-steel-400 block mt-0.5">
                      {ui.footer.workshopNote}
                    </span>
                  </span>
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  onClick={() => trackEvent('phone_click', { context: 'footer' })}
                  className="flex items-center gap-2.5 text-warm-100 hover:text-spark-400 font-mono transition-colors"
                >
                  <Phone className="w-4 h-4 text-spark-500 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS.emailHref}
                  onClick={() => trackEvent('email_click', { context: 'footer' })}
                  className="flex items-center gap-2.5 text-warm-100 hover:text-spark-400 font-mono text-xs sm:text-sm transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-spark-500 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.email}</span>
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { context: 'footer' })}
                  className="flex items-center gap-2.5 text-[#4CC38A] hover:underline font-medium"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{ui.ctas.whatsappUs}</span>
                </a>

                {/* Instagram Profile Integration */}
                <div className="pt-2 border-t border-graphite-800">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-steel-400 block mb-1">
                    {ui.footer.instagramHeading}
                  </span>
                  {SOCIAL.isInstagramConfigured ? (
                    <a
                      href={SOCIAL.instagramProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-warm-100 hover:text-spark-400"
                    >
                      <Instagram className="w-4 h-4 text-spark-500" aria-hidden="true" />
                      <span>@{SOCIAL.instagramHandle}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-xs text-steel-400">
                      <Instagram className="w-3.5 h-3.5 text-steel-400" aria-hidden="true" />
                      <span>
                        {SOCIAL.instagramHandle} ({ui.footer.instagramPending})
                      </span>
                    </span>
                  )}
                </div>
              </div>

              {/* Nashik Landing Links */}
              <div className="pt-2 border-t border-graphite-800">
                <h3 className="text-[11px] font-mono uppercase tracking-wider text-steel-400 mb-2">
                  {ui.footer.campaignsTitle}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {CAMPAIGN_LANDINGS.map((c) => (
                    <Link
                      key={c.slug}
                      to={buildPath(lang, `nashik/${c.slug}`)}
                      className="text-[11px] px-2 py-0.5 border border-graphite-700 hover:border-spark-500 text-steel-300 hover:text-warm-100 transition-colors"
                    >
                      {c[lang]?.keywordLabel || c.en.keywordLabel}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Legal & Consent Bar (padded cleanly clear of floating WhatsApp trigger) */}
      <div className="border-t border-graphite-800 bg-graphite-950">
        <div className="max-w-[1320px] mx-auto pl-4 sm:pl-6 lg:pl-8 pr-4 sm:pr-48 lg:pr-56 pt-4 pb-20 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-steel-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {new Date().getFullYear()} {ui.footer.copyright}</span>
            <span aria-hidden="true">·</span>
            <span>{ui.footer.ownerLine}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to={buildPath(lang, 'privacy-policy')} className="hover:text-warm-100 transition-colors">
              {ui.footer.privacyLink}
            </Link>
            <button
              type="button"
              onClick={onOpenConsent}
              className="hover:text-warm-100 transition-colors cursor-pointer underline underline-offset-2"
            >
              {ui.footer.consentSettings}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
