// Excerpt from the-grid — i18n source of truth (7 locales).
// One typed locale table feeds: next-intl routing, <html lang>, hreflang
// alternates, and OpenGraph locale tags. Add a locale here and every
// SEO surface picks it up.

import { defineRouting } from "next-intl/routing";

export const locales = ["en", "fr", "es", "de", "it", "nl", "zh"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const hreflangTag: Record<Locale, string> = {
  en: "en", fr: "fr", es: "es", de: "de", it: "it", nl: "nl", zh: "zh",
};

export const openGraphLocale: Record<Locale, string> = {
  en: "en_US", fr: "fr_FR", es: "es_ES", de: "de_DE",
  it: "it_IT", nl: "nl_NL", zh: "zh_CN",
};

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "as-needed",
  // Never redirect based on cookie/Accept-Language — the URL is the single
  // source of truth. EN lives at `/`, other locales at `/<code>/`.
  localeDetection: false,
});
