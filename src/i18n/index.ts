// Dictionary lookup. Only English exists for now; other languages fall back
// to English with a build-time console warning (never a build failure).
//
// Adding a language is one line per language:
//   1. import ja from './ja.ts';          (add the import below)
//   2. add `ja,` to the `dicts` object below.
// The guide files under src/content/guides/<lang>/ are picked up separately
// by the [lang] routes; a missing dict must never break the build.

import en, { type Dict } from './en.ts';
import ja from './ja.ts';
import ko from './ko.ts';
import es from './es.ts';
import de from './de.ts';
import fr from './fr.ts';
import ptBr from './pt-br.ts';
import zhTw from './zh-tw.ts';
import zhCn from './zh-cn.ts';

const dicts: Record<string, Dict> = {
  en,
  ja,
  ko,
  es,
  de,
  fr,
  'pt-br': ptBr,
  'zh-tw': zhTw,
  'zh-cn': zhCn,
};

export function getDict(lang: string): Dict {
  const d = dicts[lang];
  if (d) return d;
  if (lang && lang !== 'en') {
    console.warn(`[i18n] No dictionary for "${lang}" yet — falling back to English.`);
  }
  return en;
}

export type { Dict };
