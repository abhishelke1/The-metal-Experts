import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import { getMediaSlot } from '../data/media';
import { useI18n } from '../i18n/I18nContext';
import { FabricationSchematic } from './FabricationSchematics';

/**
 * Displays a real project/service photograph when available, or a clearly identified
 * architectural blueprint schematic placeholder when real site imagery is not yet uploaded.
 */
export function MediaSlot({
  slotId,
  alt,
  theme = 'dark',
  aspectClass,
  priority = false,
  className = '',
  showSizeNote = false,
}) {
  const slot = getMediaSlot(slotId);
  const { ui } = useI18n();
  const [imgFailed, setImgFailed] = useState(false);

  const showLivePhoto = !slot.isPlaceholder && !imgFailed;
  const resolvedAspect = aspectClass || slot.aspectClass || 'aspect-[4/3]';

  if (showLivePhoto) {
    return (
      <div
        className={`relative overflow-hidden bg-graphite-900 border ${
          theme === 'dark' ? 'border-graphite-700' : 'border-warm-rule'
        } ${resolvedAspect} ${className}`}
      >
        <picture>
          <source srcSet={slot.src} type="image/webp" />
          <img
            src={slot.fallbackSrc}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </picture>
      </div>
    );
  }

  const isDarkTheme = theme === 'dark';

  return (
    <figure
      className={`relative overflow-hidden border ${resolvedAspect} ${
        isDarkTheme
          ? 'bg-steel-grid border-graphite-700 text-warm-100'
          : 'bg-drafting-grid border-warm-rule text-graphite-900'
      } ${className}`}
    >
      {/* Top Blueprint Index Bar */}
      <div
        className={`flex items-center justify-between px-3.5 py-2 border-b text-[11px] font-mono tracking-wider uppercase ${
          isDarkTheme
            ? 'border-graphite-700 bg-graphite-950/90 text-steel-300'
            : 'border-warm-rule bg-warm-50/95 text-steel-500'
        }`}
      >
        <span className="flex items-center gap-1.5 font-semibold">
          <Camera className="w-3.5 h-3.5 text-spark-500 shrink-0" aria-hidden="true" />
          <span>{slot.slotCode}</span>
        </span>
        <span
          className={`px-2 py-0.5 font-semibold ${
            isDarkTheme ? 'bg-graphite-800 text-spark-400' : 'bg-warm-200 text-spark-text'
          }`}
        >
          {ui.media.placeholderBadge}
        </span>
      </div>

      {/* Schematic SVG */}
      <div className="w-full h-[calc(100%-34px)] flex items-center justify-center p-4 pb-10">
        <FabricationSchematic type={slot.schematic} theme={theme} />
      </div>

      {/* Honest Bottom Note */}
      <figcaption
        className={`absolute inset-x-0 bottom-0 px-3.5 py-2 border-t text-[11px] leading-snug flex flex-wrap items-center justify-between gap-2 ${
          isDarkTheme
            ? 'border-graphite-700 bg-graphite-950/90 text-steel-300'
            : 'border-warm-rule bg-warm-50/95 text-steel-600'
        }`}
      >
        <span>{ui.media.placeholderHelper}</span>
        {showSizeNote && (
          <span className="font-mono text-[10px] opacity-80">
            {ui.media.recommendedLabel}: {slot.recommendedSize}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
