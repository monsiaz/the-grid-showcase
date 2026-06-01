// Excerpt from the-grid — reusable localized SEO group for Payload.
// Drop seoField() into any collection or global to expose editable
// <title> / meta description / keywords / OG image to admins, per locale.
// Pages read these via Next.js generateMetadata() and fall back to the
// translated i18n defaults when a field is left empty.

import type { Field } from "payload";

export function seoField({
  name = "seo",
  label = "SEO (titre + meta)",
}: { name?: string; label?: string } = {}): Field {
  return {
    name,
    type: "group",
    label,
    fields: [
      {
        name: "metaTitle",
        type: "text",
        localized: true,
        admin: { description: "<title> (50–60 chars). Empty = translated default." },
      },
      {
        name: "metaDescription",
        type: "textarea",
        localized: true,
        admin: { description: "Meta description (140–160 chars). Shown in Google results." },
      },
      {
        name: "keywords",
        type: "text",
        localized: true,
      },
      // ogImage uses a custom image field (media-library picker) in the real app.
      { name: "ogImage", type: "text", admin: { description: "Open Graph image (1200×630)." } },
    ],
  };
}
