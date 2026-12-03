// Language registry for the SubLive content site.
//
// URL segments (lowercase) are the source of truth for routing:
//   en -> no prefix ("/", "/guides/<slug>/")
//   ja, ko, es, de, fr, pt-br, zh-tw, zh-cn -> "/<code>/", "/<code>/guides/<slug>/"
// Adding a language later = one entry here + one dict file (src/i18n/<code>.ts)
// + guide files under src/content/guides/<code>/.
//
// zh-cn is aimed at Simplified Chinese readers, including users in mainland
// China. SubLive is listed in the mainland China App Store as well as the
// US App Store; zh-cn pages link to the China listing (see src/lib/appStore.ts).

export interface LangInfo {
  /** Lowercase URL segment / dict key, e.g. 'pt-br'. */
  code: string;
  /** URL path segment; '' for English (no prefix). */
  path: string;
  /** Native label shown in the language switcher. */
  label: string;
  /** Value for <html lang="...">. */
  htmlLang: string;
  /** Value for the hreflang link tag. */
  hreflang: string;
}

export const LANGS: LangInfo[] = [
  { code: 'en', path: '', label: 'English', htmlLang: 'en', hreflang: 'en' },
  { code: 'ja', path: 'ja', label: '日本語', htmlLang: 'ja', hreflang: 'ja' },
  { code: 'ko', path: 'ko', label: '한국어', htmlLang: 'ko', hreflang: 'ko' },
  { code: 'es', path: 'es', label: 'Español', htmlLang: 'es', hreflang: 'es' },
  { code: 'de', path: 'de', label: 'Deutsch', htmlLang: 'de', hreflang: 'de' },
  { code: 'fr', path: 'fr', label: 'Français', htmlLang: 'fr', hreflang: 'fr' },
  { code: 'pt-br', path: 'pt-br', label: 'Português', htmlLang: 'pt-BR', hreflang: 'pt-BR' },
  { code: 'zh-tw', path: 'zh-tw', label: '繁體中文', htmlLang: 'zh-Hant', hreflang: 'zh-TW' },
  { code: 'zh-cn', path: 'zh-cn', label: '简体中文', htmlLang: 'zh-CN', hreflang: 'zh-CN' },
];

export const LANG_CODES = LANGS.map((l) => l.code);

/** The 8 non-English languages (used for [lang] getStaticPaths). */
export const NON_EN_LANGS = LANGS.filter((l) => l.code !== 'en');

export function langByCode(code: string): LangInfo {
  return LANGS.find((l) => l.code === code) ?? LANGS[0];
}

export function isSupportedLang(code: string): boolean {
  return LANGS.some((l) => l.code === code);
}

/**
 * Map a browser language tag (navigator.language) to one of our codes.
 * Examples: 'ja-JP' -> 'ja', 'pt-BR' -> 'pt-br', 'es-MX' -> 'es',
 * 'de-AT' -> 'de', 'zh-TW'/'zh-HK' -> 'zh-tw', 'zh-CN'/'zh-SG'/bare 'zh'
 * -> 'zh-cn'. Script subtags win: anything with 'Hant' -> 'zh-tw',
 * anything with 'Hans' -> 'zh-cn' (e.g. 'zh-Hant-TW'). Anything else
 * defaults to 'en' (never redirects).
 */
export function mapBrowserLang(tag: string): string {
  const t = (tag || '').toLowerCase();
  if (t.includes('hant')) return 'zh-tw';
  if (t.includes('hans')) return 'zh-cn';
  if (t === 'zh-tw' || t === 'zh-hk' || t === 'zh-mo') return 'zh-tw';
  if (t === 'zh-cn' || t === 'zh-sg' || t === 'zh') return 'zh-cn';
  if (t === 'pt-br') return 'pt-br';
  const primary = t.split('-')[0];
  if (primary === 'ja') return 'ja';
  if (primary === 'ko') return 'ko';
  if (primary === 'es') return 'es';
  if (primary === 'de') return 'de';
  if (primary === 'fr') return 'fr';
  if (primary === 'pt') return 'pt-br';
  return 'en';
}

/**
 * Build the alternates list for one page: [{ lang, href }] for all 9
 * languages. `makeHref` receives a LangInfo and returns that language's
 * URL path for the page (English href has no prefix).
 */
export function alternatesFor(makeHref: (lang: LangInfo) => string): { lang: string; href: string }[] {
  return LANGS.map((l) => ({ lang: l.code, href: makeHref(l) }));
}
