import React from 'react';

/**
 * Custom V-notch weld seam divider echoing the V-groove under the TME monogram logo.
 * Visually connects contrasting warm-white and graphite industrial sections.
 */
export function SectionDivider({ from = 'dark', to = 'light' }) {
  const topClass =
    from === 'dark' ? 'bg-graphite-900' : from === 'stone' ? 'bg-warm-200' : 'bg-warm-100';
  const fillBottom =
    to === 'dark' ? '#171A1D' : to === 'stone' ? '#DCD8CE' : '#E8E5DE';

  return (
    <div className={`relative w-full h-7 overflow-hidden ${topClass}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 28"
        preserveAspectRatio="none"
        className="block w-full h-full"
      >
        <polygon points="0,28 0,20 704,20 720,4 736,20 1440,20 1440,28" fill={fillBottom} />
        <polygon points="711,13 720,4 729,13 720,21" fill="#D8662C" />
      </svg>
    </div>
  );
}
