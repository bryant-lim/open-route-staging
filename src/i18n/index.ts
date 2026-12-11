// English is the source language and lives in the pages themselves.
// Chinese is looked up by the exact English string in ./zh.ts, under /zh/ URLs.
import { zh } from './zh';

export type Lang = 'en' | 'zh';

/** getStaticPaths entries that build a page once per language. */
export const langPaths = [{ params: { lang: undefined } }, { params: { lang: 'zh' } }];

const missing = new Set<string>();

export function i18n(url: URL) {
  const lang: Lang = /^\/zh(\/|$)/.test(url.pathname) ? 'zh' : 'en';

  /** Translate a string. `{name}` placeholders are filled from `vars`. */
  const t = (text: string, vars: Record<string, string | number> = {}) => {
    if (lang === 'zh' && zh[text] === undefined && !missing.has(text)) {
      missing.add(text);
      console.warn(`[i18n] missing Chinese text: ${JSON.stringify(text)}`);
    }
    const out = lang === 'zh' ? (zh[text] ?? text) : text;
    return out.replace(/\{(\w+)\}/g, (match, key) => String(vars[key] ?? match));
  };

  /** Keep an internal link inside the current language. */
  const l = (href: string) => (lang === 'zh' && href.startsWith('/') ? `/zh${href}` : href);

  /** The current path without its language prefix. */
  const path = url.pathname.replace(/^\/zh(?=\/|$)/, '') || '/';

  return { lang, t, l, path };
}
