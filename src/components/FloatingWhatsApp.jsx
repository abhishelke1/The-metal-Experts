import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export function FloatingWhatsApp() {
  const { ui } = useI18n();
  const href = buildWhatsAppUrl(ui.whatsapp.floatingMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ui.whatsapp.floatingTitle}
      title={ui.whatsapp.floatingTitle}
      onClick={() => trackEvent('whatsapp_click', { context: 'floating_button' })}
      className="fixed bottom-5 right-5 z-40 chamfer-btn flex items-center gap-2 bg-[#1D6B44] hover:bg-[#175837] text-white font-semibold text-xs sm:text-sm px-4 py-3 shadow-xl border border-[#4CC38A]/40 transition-colors"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span>{ui.whatsapp.floatingLabel}</span>
    </a>
  );
}
