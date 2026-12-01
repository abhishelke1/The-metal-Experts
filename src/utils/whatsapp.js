import { BUSINESS } from '../config/site';

/**
 * Generates an official WhatsApp Click-to-Chat URL with a properly URL-encoded pre-filled message.
 * Visitors explicitly open WhatsApp and choose to send the message.
 */
export function buildWhatsAppUrl(message) {
  const cleanMessage = (message || '').trim();
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  if (!cleanMessage) return base;
  return `${base}?text=${encodeURIComponent(cleanMessage)}`;
}

/**
 * Formats a structured quote inquiry payload into plain text lines
 * shared by both WhatsApp Click-to-Chat and direct Email order links.
 */
export function formatQuoteLines({ fields, labels }) {
  return [
    labels.waHeader,
    '',
    `${labels.name}: ${fields.name || '-'}`,
    `${labels.phone}: ${fields.phone || '-'}`,
    `${labels.customerType}: ${fields.customerType || '-'}`,
    `${labels.service}: ${fields.service || '-'}`,
    `${labels.location}: ${fields.location || '-'}`,
    fields.dimensions ? `${labels.dimensions}: ${fields.dimensions}` : null,
    fields.description ? `${labels.description}: ${fields.description}` : null,
    fields.hasPhoto ? `${labels.photoNote}` : null,
  ].filter(Boolean);
}

/**
 * Generates an official WhatsApp Click-to-Chat URL with a properly URL-encoded pre-filled message.
 */
export function buildQuoteWhatsAppMessage({ lang, fields, labels }) {
  const lines = formatQuoteLines({ fields, labels });
  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Generates a pre-filled mailto: link addressed to the verified business email
 * so visitors can send quote or partnership requests directly via email.
 */
export function buildEmailOrderUrl({ subject, bodyLines = [] }) {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (bodyLines.length > 0) params.set('body', bodyLines.join('\n'));
  const query = params.toString().replace(/\+/g, '%20');
  return `${BUSINESS.emailHref}${query ? `?${query}` : ''}`;
}
