import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Instagram, Mail, Menu, MessageCircle, Phone, X, ArrowRight } from 'lucide-react';
import { BUSINESS, LANGUAGE_LABELS, SOCIAL, SUPPORTED_LANGUAGES } from '../config/site';
import { buildPath, switchLanguagePath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { savePreferredLanguage } from '../i18n/I18nContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { BrandLogo } from './BrandLogo';

export function Navbar({ minimal = false }) {
  const { lang, ui } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Escape closes mobile drawer
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLanguageChange = (targetLang) => {
    savePreferredLanguage(targetLang);
    navigate(switchLanguagePath(location.pathname, targetLang));
  };

  const navItems = [
    { label: ui.nav.services, to: buildPath(lang, 'services') },
    { label: ui.nav.projects, to: buildPath(lang, 'projects') },
    { label: ui.nav.residential, to: buildPath(lang, 'residential-fabrication') },
    { label: ui.nav.industrial, to: buildPath(lang, 'commercial-industrial-fabrication') },
    { label: ui.nav.partnerships, to: buildPath(lang, 'partnerships') },
    { label: ui.nav.about, to: buildPath(lang, 'about') },
    { label: ui.nav.contact, to: buildPath(lang, 'contact') },
  ];

  const waUrl = buildWhatsAppUrl(ui.whatsapp.headerMessage);

  return (
    <header className="sticky top-0 z-40 bg-graphite-950/95 backdrop-blur-sm border-b border-graphite-700">
      <a href="#main-content" className="skip-link">
        {ui.nav.skipToContent}
      </a>

      {/* Top Precision Spec Bar */}
      <div className="bg-graphite-900 border-b border-graphite-800 text-[11px] font-mono text-steel-300">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 truncate">
            <span className="inline-block w-2 h-2 bg-spark-500 rotate-45 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {ui.brand.name} · {ui.brand.locationValue}
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <a
              href={BUSINESS.emailHref}
              onClick={() => trackEvent('email_click', { context: 'top_bar' })}
              className="hidden lg:inline-flex items-center gap-1.5 text-steel-300 hover:text-spark-400 transition-colors"
            >
              <Mail className="w-3 h-3 text-spark-500" aria-hidden="true" />
              <span>{BUSINESS.email}</span>
            </a>

            <a
              href={BUSINESS.phoneHref}
              onClick={() => trackEvent('phone_click', { context: 'top_bar' })}
              className="hidden sm:inline-flex items-center gap-1.5 text-warm-100 hover:text-spark-400 transition-colors"
            >
              <Phone className="w-3 h-3 text-spark-500" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>

            {SOCIAL.isInstagramConfigured && (
              <a
                href={SOCIAL.instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram @${SOCIAL.instagramHandle}`}
                className="hidden md:inline-flex items-center gap-1 text-steel-300 hover:text-spark-400 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-spark-500" aria-hidden="true" />
                <span>@{SOCIAL.instagramHandle}</span>
              </a>
            )}

            {/* Language Selector */}
            <div
              className="flex items-center border border-graphite-700 bg-graphite-950"
              role="group"
              aria-label={ui.nav.languageLabel}
            >
              {SUPPORTED_LANGUAGES.map((code) => {
                const isActive = code === lang;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLanguageChange(code)}
                    aria-pressed={isActive}
                    className={`px-2 py-0.5 text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-spark-500 text-graphite-950'
                        : 'text-steel-300 hover:text-warm-100 hover:bg-graphite-800'
                    }`}
                  >
                    {LANGUAGE_LABELS[code].code}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to={buildPath(lang)}
          className="flex items-center gap-3 shrink-0 group"
          aria-label={`${ui.brand.name} — ${ui.nav.home}`}
        >
          <BrandLogo variant="dark" compact className="w-[100px] sm:w-[112px]" />
          <div className="hidden 2xl:flex flex-col border-l border-graphite-700 pl-3 leading-tight">
            <span className="font-display text-sm font-bold tracking-wider uppercase text-warm-100 group-hover:text-spark-400 transition-colors whitespace-nowrap">
              {ui.brand.name}
            </span>
            <span className="text-[11px] text-steel-300 whitespace-nowrap">{ui.brand.tagline}</span>
          </div>
        </Link>

        {/* Desktop Links (hidden in distraction-free landing mode) */}
        {!minimal ? (
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-2 xl:px-2.5 py-2 text-[12px] xl:text-[13px] font-medium tracking-wide whitespace-nowrap transition-colors border-b-2 ${
                    isActive
                      ? 'text-warm-100 border-spark-500'
                      : 'text-steel-300 border-transparent hover:text-warm-100 hover:border-graphite-600'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        ) : (
          <div className="hidden lg:flex items-center">
            <Link
              to={buildPath(lang)}
              className="text-xs font-mono uppercase tracking-wider text-steel-300 hover:text-warm-100 underline underline-offset-4"
            >
              {ui.ctas.backToSite}
            </Link>
          </div>
        )}

        {/* Right Header Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { context: 'header' })}
            className="hidden sm:inline-flex items-center gap-1.5 border border-graphite-600 hover:border-[#4CC38A] text-warm-100 hover:text-[#4CC38A] px-3 py-2 text-xs font-semibold transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#4CC38A]" aria-hidden="true" />
            <span>{ui.whatsapp.floatingLabel}</span>
          </a>

          {!minimal && (
            <Link
              to={buildPath(lang, 'request-quote')}
              className="chamfer-btn hidden sm:inline-flex items-center gap-1.5 bg-spark-500 hover:bg-spark-400 text-graphite-950 font-bold text-xs tracking-wide px-4 py-2.5 transition-colors"
            >
              <span>{ui.nav.quote}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          )}

          {minimal && (
            <a
              href={BUSINESS.phoneHref}
              onClick={() => trackEvent('phone_click', { context: 'landing_header' })}
              className="chamfer-btn inline-flex items-center gap-1.5 bg-spark-500 hover:bg-spark-400 text-graphite-950 font-bold text-xs px-4 py-2.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          )}

          {/* Mobile Drawer Trigger */}
          {!minimal && (
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? ui.nav.menuClose : ui.nav.menuOpen}
              className="lg:hidden p-2 border border-graphite-700 text-warm-100 hover:border-spark-500 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {!minimal && mobileOpen && (
        <div className="lg:hidden border-t border-graphite-700 bg-graphite-950">
          <nav className="px-4 py-4 flex flex-col gap-1" aria-label="Mobile Primary">
            <NavLink
              to={buildPath(lang)}
              end
              className={({ isActive }) =>
                `px-3 py-2.5 text-sm font-medium border-l-2 ${
                  isActive
                    ? 'border-spark-500 bg-graphite-900 text-warm-100'
                    : 'border-transparent text-steel-300 hover:bg-graphite-900 hover:text-warm-100'
                }`
              }
            >
              {ui.nav.home}
            </NavLink>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-3 py-2.5 text-sm font-medium border-l-2 ${
                    isActive
                      ? 'border-spark-500 bg-graphite-900 text-warm-100'
                      : 'border-transparent text-steel-300 hover:bg-graphite-900 hover:text-warm-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to={buildPath(lang, 'guides')}
              className={({ isActive }) =>
                `px-3 py-2.5 text-sm font-medium border-l-2 ${
                  isActive
                    ? 'border-spark-500 bg-graphite-900 text-warm-100'
                    : 'border-transparent text-steel-300 hover:bg-graphite-900 hover:text-warm-100'
                }`
              }
            >
              {ui.nav.guides}
            </NavLink>

            <div className="mt-4 pt-4 border-t border-graphite-800 grid grid-cols-1 gap-2.5">
              <Link
                to={buildPath(lang, 'request-quote')}
                className="chamfer-btn flex items-center justify-center gap-2 bg-spark-500 text-graphite-950 font-bold text-sm py-3"
              >
                <span>{ui.nav.quote}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { context: 'mobile_drawer' })}
                className="flex items-center justify-center gap-2 bg-[#1D6B44] text-white font-semibold text-sm py-3"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{ui.ctas.whatsappUs}</span>
              </a>
              <a
                href={BUSINESS.phoneHref}
                onClick={() => trackEvent('phone_click', { context: 'mobile_drawer' })}
                className="flex items-center justify-center gap-2 border border-graphite-700 text-warm-100 font-mono text-sm py-2.5"
              >
                <Phone className="w-4 h-4 text-spark-500" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={BUSINESS.emailHref}
                  onClick={() => trackEvent('email_click', { context: 'mobile_drawer' })}
                  className="flex items-center justify-center gap-1.5 border border-graphite-700 text-steel-300 text-xs py-2.5 truncate px-2"
                >
                  <Mail className="w-3.5 h-3.5 text-spark-500 shrink-0" />
                  <span className="truncate">{ui.ctas.emailUs}</span>
                </a>
                {SOCIAL.isInstagramConfigured && (
                  <a
                    href={SOCIAL.instagramProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 border border-graphite-700 text-steel-300 text-xs py-2.5 truncate px-2"
                  >
                    <Instagram className="w-3.5 h-3.5 text-spark-500 shrink-0" />
                    <span className="truncate">@{SOCIAL.instagramHandle}</span>
                  </a>
                )}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
