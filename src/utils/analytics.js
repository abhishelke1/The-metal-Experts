import { ANALYTICS } from '../config/site';

const CONSENT_KEY = 'tme_analytics_consent_v1';

export function getStoredConsent() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveConsent(consent) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({
        essential: true,
        analytics: Boolean(consent.analytics),
        marketing: Boolean(consent.marketing),
        updatedAt: new Date().toISOString(),
      })
    );
  } catch {
    // Ignore storage quota / privacy mode errors
  }

  if (consent.analytics || consent.marketing) {
    initializeTrackingScripts(consent);
  }
}

let trackingInitialized = false;

/**
 * Initializes configured analytics scripts ONLY when real IDs exist in environment variables
 * AND the visitor has granted consent. Zero fake IDs are ever injected.
 */
export function initializeTrackingScripts(consent = getStoredConsent()) {
  if (typeof window === 'undefined' || trackingInitialized || !consent) return;
  if (!consent.analytics && !consent.marketing) return;

  const { ga4Id, gtmId, googleAdsId, metaPixelId } = ANALYTICS;
  const hasAnyTag = Boolean(ga4Id || gtmId || googleAdsId || metaPixelId);
  if (!hasAnyTag) return;

  trackingInitialized = true;
  window.dataLayer = window.dataLayer || [];

  // Google Tag Manager (when GTM ID is configured)
  if (gtmId && (consent.analytics || consent.marketing)) {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(gtmScript);
  }

  // Google Analytics 4 / Google Ads gtag.js (when GA4 or Ads ID is configured without GTM)
  const primaryGtagId = (consent.analytics && ga4Id) || (consent.marketing && googleAdsId);
  if (!gtmId && primaryGtagId) {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());

    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGtagId)}`;
    document.head.appendChild(gtagScript);

    if (ga4Id && consent.analytics) {
      window.gtag('config', ga4Id, { anonymize_ip: true });
    }
    if (googleAdsId && consent.marketing) {
      window.gtag('config', googleAdsId);
    }
  }

  // Meta Pixel (when Pixel ID is configured and marketing consent granted)
  if (metaPixelId && consent.marketing && !window.fbq) {
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', metaPixelId);
    window.fbq('track', 'PageView');
  }
}

/**
 * Tracks key conversion actions across GA4, GTM dataLayer, Google Ads, and Meta Pixel
 * strictly within active consent and configured IDs.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  const consent = getStoredConsent();
  if (!consent || (!consent.analytics && !consent.marketing)) return;

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);

    if (
      consent.marketing &&
      ANALYTICS.googleAdsId &&
      eventName === 'quote_form_submit' &&
      ANALYTICS.googleAdsQuoteLabel
    ) {
      window.gtag('event', 'conversion', {
        send_to: `${ANALYTICS.googleAdsId}/${ANALYTICS.googleAdsQuoteLabel}`,
      });
    }

    if (
      consent.marketing &&
      ANALYTICS.googleAdsId &&
      eventName === 'dealer_inquiry_submit' &&
      ANALYTICS.googleAdsPartnerLabel
    ) {
      window.gtag('event', 'conversion', {
        send_to: `${ANALYTICS.googleAdsId}/${ANALYTICS.googleAdsPartnerLabel}`,
      });
    }
  }

  if (typeof window.fbq === 'function' && consent.marketing) {
    if (eventName === 'quote_form_submit' || eventName === 'dealer_inquiry_submit') {
      window.fbq('track', 'Lead', params);
    } else if (
      eventName === 'whatsapp_click' ||
      eventName === 'phone_click' ||
      eventName === 'email_click'
    ) {
      window.fbq('track', 'Contact', params);
    } else {
      window.fbq('trackCustom', eventName, params);
    }
  }
}

export function trackPageView(path, title) {
  if (typeof window === 'undefined') return;
  const consent = getStoredConsent();
  if (!consent || !consent.analytics) return;

  if (typeof window.gtag === 'function' && ANALYTICS.ga4Id) {
    window.gtag('event', 'page_view', { page_path: path, page_title: title });
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: 'virtual_pageview', page_path: path, page_title: title });
  }
}
