import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { SOCIAL } from '../config/site';
import { PROJECT_ITEMS } from '../data/projects';
import { buildPath } from '../data/routes';
import { useI18n } from '../i18n/I18nContext';
import { MediaSlot } from './MediaSlot';

/**
 * Compliant Instagram showcase:
 * - Renders official Instagram embeds ONLY when post URLs are explicitly configured in SOCIAL.curatedInstagramPosts.
 * - Otherwise displays a profile CTA (when handle is set) or an honest pending configuration card,
 *   alongside shareable project highlights linking to Open Graph-enabled project pages.
 */
export function InstagramSection({ sectionCopy }) {
  const { lang, ui } = useI18n();
  const hasCuratedEmbeds = SOCIAL.curatedInstagramPosts.length > 0;
  const featuredHighlights = PROJECT_ITEMS.slice(0, 3);

  const extractInstagramEmbedUrl = (postUrl) => {
    const match = postUrl.match(/instagram\.com\/(?:p|reel)\/([^/?#]+)/i);
    if (!match) return null;
    return `https://www.instagram.com/p/${match[1]}/embed/`;
  };

  return (
    <section className="bg-warm-200 border-y border-warm-rule py-16 lg:py-20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-widest text-spark-text font-semibold block mb-2">
              {sectionCopy.eyebrow}
            </span>
            <h2 className="display-heading font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-graphite-900">
              {sectionCopy.heading}
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:items-end gap-3">
            <p className="text-sm text-steel-600 sm:text-right">{sectionCopy.intro}</p>
            {SOCIAL.isInstagramConfigured ? (
              <a
                href={SOCIAL.instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-graphite-900 hover:bg-graphite-800 text-warm-100 text-xs font-semibold px-4 py-2.5 transition-colors"
              >
                <Instagram className="w-4 h-4 text-spark-400" aria-hidden="true" />
                <span>@{SOCIAL.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : (
              <div className="inline-flex items-center gap-2 border border-warm-rule bg-warm-50 px-3.5 py-2 text-xs font-mono text-graphite-900">
                <Instagram className="w-4 h-4 text-spark-text shrink-0" aria-hidden="true" />
                <span>{SOCIAL.instagramHandle}</span>
              </div>
            )}
          </div>
        </div>

        {hasCuratedEmbeds ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SOCIAL.curatedInstagramPosts.map((item) => {
              const embedUrl = extractInstagramEmbedUrl(item.postUrl);
              if (!embedUrl) return null;
              return (
                <div key={item.id} className="bg-warm-50 border border-warm-rule overflow-hidden">
                  <iframe
                    src={embedUrl}
                    title={`Instagram post ${item.id}`}
                    className="w-full h-[460px] border-0"
                    loading="lazy"
                    allowTransparency="true"
                  />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredHighlights.map((project) => {
                const p = project[lang] || project.en;
                return (
                  <Link
                    key={project.slug}
                    to={buildPath(lang, `projects/${project.slug}`)}
                    className="group bg-warm-50 border border-warm-rule hover:border-graphite-900 transition-colors flex flex-col"
                  >
                    <MediaSlot
                      slotId={project.mediaId}
                      alt={p.title}
                      theme="light"
                      aspectClass="aspect-[4/3]"
                    />
                    <div className="p-4 flex items-center justify-between gap-3">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-spark-text block">
                          {p.categoryLabel}
                        </span>
                        <h3 className="font-display text-lg font-bold text-graphite-900 group-hover:text-spark-text transition-colors">
                          {p.title}
                        </h3>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-steel-500 group-hover:text-graphite-900 shrink-0" />
                    </div>
                  </Link>
                );
              })}
            </div>

            {!SOCIAL.isInstagramConfigured && (
              <p className="text-xs font-mono text-steel-600 border-l-2 border-spark-500 pl-3 py-1">
                {sectionCopy.pendingNote}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
