/**
 * Canonical route map shared by the React Router SPA and the static SEO post-build script.
 * Slugs remain stable across /en, /mr, and /hi so hreflang mapping and language switching are 1:1.
 */

export const SERVICE_SLUGS = [
  'industrial-sheds',
  'safety-doors',
  'metal-stands',
  'custom-gates',
  'grill-windows',
  'railing-works',
  'sliding-windows',
  'solar-panel-installation',
];

export const PROJECT_SLUGS = [
  'industrial-shed-structure',
  'custom-ms-safety-door',
  'heavy-duty-metal-stands',
  'bespoke-compound-gate',
  'architectural-window-grills',
  'staircase-balcony-railings',
  'aluminium-sliding-windows',
  'rooftop-solar-mounting',
];

export const GUIDE_SLUGS = [
  'choosing-custom-gate-steel-gauge-nashik',
  'safety-door-design-ventilation-locking',
  'industrial-shed-truss-roofing-basics',
  'aluminium-sliding-window-track-glass-guide',
  'solar-panel-mounting-structure-corrosion',
];

export const CAMPAIGN_LANDING_SLUGS = [
  'steel-fabrication',
  'steel-gates',
  'metal-railing-fabrication',
  'industrial-shed-fabrication',
  'safety-doors',
  'aluminium-sliding-windows',
];

export function buildPath(lang, subPath = '') {
  const cleanSub = subPath.replace(/^\/+|\/+$/g, '');
  return cleanSub ? `/${lang}/${cleanSub}` : `/${lang}`;
}

export function switchLanguagePath(currentPathname, targetLang) {
  const parts = currentPathname.split('/').filter(Boolean);
  if (parts.length === 0) return `/${targetLang}`;
  if (['en', 'mr', 'hi'].includes(parts[0])) {
    parts[0] = targetLang;
    return `/${parts.join('/')}`;
  }
  return `/${targetLang}`;
}
