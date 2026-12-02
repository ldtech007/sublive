// Parse a guide's raw markdown body for its FAQ section and numbered steps,
// so GuidePage can emit FAQPage + HowTo JSON-LD without touching the visible page.
// FAQ headings are `## FAQ` in every language except Spanish
// (`## Preguntas frecuentes`). Step headings are numbered in every language:
// Step / ステップ / Schritt / Paso / Étape / Passo + number.

const FAQ_HEADINGS = ['FAQ', 'Preguntas frecuentes'];
const STEP_RE = /^(?:Step|ステップ|Schritt|Paso|Étape|Passo)\s*\d+\s*[:：]\s*(.*)$/;

export interface FaqItem {
  q: string;
  a: string;
}

export interface StepItem {
  name: string;
  text: string;
}

// Markdown -> plain text for JSON-LD: strip links, emphasis, tags, list markers.
export function mdToText(md: string): string {
  return md
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<strong>(.*?)<\/strong>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(`+)(.*?)\1/g, '$2')
    .replace(/^\s*[>*]\s?/gm, '')
    .replace(/^\s*[-*]\s+/gm, '')
    .replace(/^\s*\d+[.)]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseGuideBody(body: string): { faq: FaqItem[]; steps: StepItem[] } {
  const lines = body.split('\n');
  let faqStart = -1;
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^##\s+(.+?)\s*$/);
    if (m && FAQ_HEADINGS.includes(m[1].trim())) {
      faqStart = i;
      break;
    }
  }
  const faq: FaqItem[] = [];
  if (faqStart >= 0) {
    let cur: FaqItem | null = null;
    const flush = () => {
      if (cur && cur.a.trim()) faq.push(cur);
    };
    for (let i = faqStart + 1; i < lines.length; i++) {
      const line = lines[i];
      if (/^##\s/.test(line)) break;
      const q = line.match(/^###\s+(.+?)\s*$/);
      if (q) {
        flush();
        cur = { q: mdToText(q[1]), a: '' };
        continue;
      }
      if (cur) cur.a += (cur.a ? '\n' : '') + line;
    }
    flush();
    faq.forEach((f) => {
      f.a = mdToText(f.a);
    });
  }
  const steps: StepItem[] = [];
  const end = faqStart >= 0 ? faqStart : lines.length;
  let curStep: StepItem | null = null;
  const flushStep = () => {
    if (curStep && curStep.text.trim()) steps.push(curStep);
  };
  for (let i = 0; i < end; i++) {
    const line = lines[i];
    if (/^##\s/.test(line)) {
      flushStep();
      curStep = null;
      continue;
    }
    const h = line.match(/^###\s+(.+?)\s*$/);
    if (h) {
      const s = h[1].trim().match(STEP_RE);
      flushStep();
      curStep = s ? { name: mdToText(s[1] || h[1]), text: '' } : null;
      continue;
    }
    if (curStep) curStep.text += (curStep.text ? '\n' : '') + line;
  }
  flushStep();
  steps.forEach((s) => {
    s.text = mdToText(s.text);
  });
  return { faq, steps };
}

export function faqPageJsonLd(faq: FaqItem[]) {
  if (!faq.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

// Single-step pages (e.g. the System Audio starter guide) are not real HowTos.
export function howToJsonLd(title: string, description: string, steps: StepItem[]) {
  if (steps.length < 2) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: title,
    description,
    step: steps.map((s) => ({ '@type': 'HowToStep', name: s.name, text: s.text })),
  };
}
