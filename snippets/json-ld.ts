// Excerpt from the-grid — JSON-LD structured data helpers.
// Per Next.js 16 guidance, JSON-LD is emitted as a native
// <script type="application/ld+json"> via dangerouslySetInnerHTML, with `<`
// escaped to neutralize injection. Organization + WebSite schemas ship on
// every page; NewsArticle / Person schemas are attached on detail routes.

import type { Locale } from "./i18n-config";

export const SITE_NAME = "The Grid Agency";

/** Serialize a JSON-LD object into a safe string (escapes `<`). */
export function serializeJsonLd(schema: unknown): string {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

/** Locale-aware path: default locale at `/`, others under `/<locale>/`.
 *  All non-root paths get a trailing slash to match the site invariant. */
export function localePath(locale: Locale, pathSegment: string, defaultLocale: Locale): string {
  const seg = pathSegment.startsWith("/") ? pathSegment : `/${pathSegment}`;
  const withSlash = (p: string) => (p === "/" ? "/" : p.endsWith("/") ? p : `${p}/`);
  if (locale === defaultLocale) return withSlash(seg);
  if (seg === "/") return `/${locale}/`;
  return withSlash(`/${locale}${seg}`);
}

export function buildOrganizationSchema(origin: string, sameAs: string[] = []) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: origin,
    logo: `${origin}/assets/grid-agency-white.png`,
  };
  if (sameAs.length > 0) schema.sameAs = sameAs;
  return schema;
}
