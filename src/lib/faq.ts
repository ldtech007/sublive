import type { Dict } from '../i18n/en.ts';

// Homepage FAQ, driven by dict keys faqTitle + faqQ1..faqQ6 / faqA1..faqA6.
// Single source of truth for both the visible <details> block (HomePage)
// and the FAQPage JSON-LD (index pages via Layout's jsonLdExtra).
export interface FaqItem {
  q: string;
  a: string;
}

const asRecord = (d: Dict) => d as unknown as Record<string, string>;

export function homeFaq(dict: Dict): FaqItem[] {
  const rec = asRecord(dict);
  const out: FaqItem[] = [];
  for (let i = 1; i <= 6; i++) {
    const q = rec[`faqQ${i}`];
    const a = rec[`faqA${i}`];
    if (q && a) out.push({ q, a });
  }
  return out;
}

export function faqPageJsonLd(dict: Dict) {
  const items = homeFaq(dict);
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
