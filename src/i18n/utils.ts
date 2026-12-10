import { ui, defaultLang } from "./ui";

export type Lang = keyof typeof ui;

/**
 * Returns the locale for a URL such as `/`, `/es/` or `/en/`.
 */
export function getLangFromUrl(url: URL): Lang {
  const [, firstSegment] = url.pathname.split("/");
  if (firstSegment in ui) return firstSegment as Lang;
  return defaultLang;
}

/**
 * Strongly typed translation helper.
 */
export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/**
 * Builds the equivalent URL in another locale, preserving the current path.
 * `/es/` -> `/en/`, `/en/projects/` -> `/es/projects/`.
 */
export function getLocalizedPath(url: URL, lang: Lang): string {
  const path = url.pathname.replace(/^\/(es|en)(?=\/|$)/, "") || "/";
  const suffix = path === "/" ? "/" : path;
  return `/${lang}${suffix}`;
}

/**
 * All locale variants of the current page, used for hreflang tags.
 */
export function getAlternateLinks(url: URL): { lang: Lang; href: string }[] {
  return (Object.keys(ui) as Lang[]).map((lang) => ({
    lang,
    href: getLocalizedPath(url, lang),
  }));
}
