/**
 * Central Media & Asset Manifest for THE METAL EXPERTS.
 *
 * - Brand logos are LIVE assets generated from the business's supplied logo.
 * - Project and service photographs are marked `isPlaceholder: true` until real
 *   project photos are placed inside `public/images/...`.
 * - No stock photography is misrepresented as completed business work.
 *
 * See ASSET_REPLACEMENT_GUIDE.md for step-by-step image replacement instructions.
 */

export const BRAND_ASSETS = {
  logoLight: '/brand/tme-logo-light.webp',
  logoLightFallback: '/brand/tme-logo-light.png',
  logoDark: '/brand/tme-logo-dark.webp',
  logoDarkFallback: '/brand/tme-logo-dark.png',
  monogramDark: '/brand/tme-monogram-dark.webp',
  monogramLight: '/brand/tme-monogram-light.webp',
  originalLogo: '/brand/tme-logo-original.jpg',
  ogDefault: '/brand/og-default.jpg',
};

export const MEDIA_SLOTS = {
  'hero-workshop': {
    id: 'hero-workshop',
    schematic: 'hero-workshop',
    isPlaceholder: true,
    src: '/images/hero/workshop-fabrication.webp',
    fallbackSrc: '/images/hero/workshop-fabrication.jpg',
    recommendedSize: '1600 x 1100 px (16:11 landscape)',
    aspectClass: 'aspect-[16/11]',
    slotCode: 'IMG-HERO-01',
  },
  'industrial-sheds': {
    id: 'industrial-sheds',
    schematic: 'industrial-sheds',
    isPlaceholder: true,
    src: '/images/services/industrial-sheds.webp',
    fallbackSrc: '/images/services/industrial-sheds.jpg',
    recommendedSize: '1400 x 960 px',
    aspectClass: 'aspect-[4/3]',
    slotCode: 'IMG-SRV-01',
  },
  'safety-doors': {
    id: 'safety-doors',
    schematic: 'safety-doors',
    isPlaceholder: true,
    src: '/images/services/safety-doors.webp',
    fallbackSrc: '/images/services/safety-doors.jpg',
    recommendedSize: '1200 x 1400 px',
    aspectClass: 'aspect-[4/3]',
    slotCode: 'IMG-SRV-02',
  },
  'metal-stands': {
    id: 'metal-stands',
    schematic: 'metal-stands',
    isPlaceholder: true,
    src: '/images/services/metal-stands.webp',
    fallbackSrc: '/images/services/metal-stands.jpg',
    recommendedSize: '1400 x 1050 px',
    aspectClass: 'aspect-[4/3]',
    slotCode: 'IMG-SRV-03',
  },
  'custom-gates': {
    id: 'custom-gates',
    schematic: 'custom-gates',
    isPlaceholder: true,
    src: '/images/services/custom-gates.webp',
    fallbackSrc: '/images/services/custom-gates.jpg',
    recommendedSize: '1400 x 1050 px',
    aspectClass: 'aspect-[4/3]',
    slotCode: 'IMG-SRV-04',
  },
  'grill-windows': {
    id: 'grill-windows',
    schematic: 'grill-windows',
    isPlaceholder: true,
    src: '/images/services/grill-windows.webp',
    fallbackSrc: '/images/services/grill-windows.jpg',
    recommendedSize: '1400 x 1050 px',
    aspectClass: 'aspect-[4/3]',
    slotCode: 'IMG-SRV-05',
  },
  'railing-works': {
    id: 'railing-works',
    schematic: 'railing-works',
    isPlaceholder: true,
    src: '/images/services/railing-works.webp',
    fallbackSrc: '/images/services/railing-works.jpg',
    recommendedSize: '1400 x 1050 px',
    aspectClass: 'aspect-[4/3]',
    slotCode: 'IMG-SRV-06',
  },
  'sliding-windows': {
    id: 'sliding-windows',
    schematic: 'sliding-windows',
    isPlaceholder: true,
    src: '/images/services/sliding-windows.webp',
    fallbackSrc: '/images/services/sliding-windows.jpg',
    recommendedSize: '1400 x 1050 px',
    aspectClass: 'aspect-[4/3]',
    slotCode: 'IMG-SRV-07',
  },
  'solar-panel-installation': {
    id: 'solar-panel-installation',
    schematic: 'solar-panel-installation',
    isPlaceholder: true,
    src: '/images/services/solar-panel-installation.webp',
    fallbackSrc: '/images/services/solar-panel-installation.jpg',
    recommendedSize: '1400 x 1050 px',
    aspectClass: 'aspect-[4/3]',
    slotCode: 'IMG-SRV-08',
  },
};

export function getMediaSlot(slotId) {
  return MEDIA_SLOTS[slotId] || MEDIA_SLOTS['hero-workshop'];
}
