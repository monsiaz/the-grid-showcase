# the-grid-showcase

Five TypeScript excerpts from the website of The Grid Agency, a motorsport agency (2026). The site is client work by Azcode (https://azcode.tech) and its full code is private.

Live site: https://www.thegrid.agency. Project page: https://thegrid.azcode.tech.

## Input and output

Each file under `snippets/` is trimmed from the production code so it reads alone.

- `i18n-config.ts`: the list of 7 locales (en, fr, es, de, it, nl, zh). It exports the next-intl routing, the hreflang tags and the Open Graph locale codes.
- `design-settings.ts`: takes a loader for the "Design Settings" global of the CMS and returns the settings merged with defaults. If the loader throws, it returns the defaults.
- `seo-field.ts`: `seoField()` returns a Payload group field with a localised title, description, keywords and an Open Graph image.
- `json-ld.ts`: builds the Organization schema, a locale-aware path with a trailing slash, and serialises JSON-LD with `<` escaped.
- `motion.tsx`: the Framer Motion variants and transitions shared by the page sections.

## Stack and requirements

The site runs on Next.js 16, React 19, TypeScript, Payload 3 on PostgreSQL, Tailwind CSS 4, next-intl and Framer Motion, hosted on Vercel. The excerpts import `next-intl`, `payload` and `framer-motion`.

Pages come from the Vercel ISR cache. A save in the Payload back office calls `revalidatePath("/", "layout")` and the next visit regenerates the page.

## Run

There is no `package.json` and nothing to run: the excerpts do not build without the private repository. Read them under `snippets/`.

## Result

Google clicks per month went from 195 in June 2026 to 380 in November 2026 (Search Console, queried on 2026-12-20).

## Limits

- The excerpts are trimmed, so they differ from the production files.
- `seo-field.ts` uses a plain text field for the Open Graph image; the production code uses a media picker.

## Licence

No open-source licence: the repository has no `LICENSE` file. The site is client work by Azcode.
