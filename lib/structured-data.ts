/**
 * schema.org JSON-LD builders.
 *
 * Kept separate from lib/site.ts because this file only ever produces plain
 * objects for <script type="application/ld+json">, never JSX or copy — a
 * different job to the rest of that file.
 */
import {
  business,
  serviceAreas,
  services,
  siteUrl,
  type AreaPage,
} from "@/lib/site";

const telephone = business.phoneHref.replace("tel:", "");

/**
 * Site-wide business identity. This is a mobile service-area business with no
 * public shopfront, so there is deliberately no `address` field — Google's own
 * guidance for service-area businesses is to describe coverage with
 * `areaServed` rather than imply a location customers can visit.
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${siteUrl}/#business`,
    name: business.name,
    url: siteUrl,
    image: `${siteUrl}/logo.webp`,
    logo: `${siteUrl}/logo.webp`,
    telephone,
    email: business.email,
    description:
      "Chimney sweeping, fireplace installation, repairs and safety checks across the Gold Coast, Tweed and Hinterland. Mobile service — no shopfront, we come to you.",
    slogan: business.tagline,
    sameAs: [business.facebookUrl],
    areaServed: serviceAreas.map((area) => ({
      "@type": "AdministrativeArea",
      name: area.region,
    })),
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
      },
    })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "17:00",
    },
  };
}

/**
 * Per-location business listing for a region or suburb page. Reinforces the
 * same "no shopfront, we travel" model, scoped to that one place — this is
 * what ties the unique per-suburb copy back to something a crawler can key on.
 */
export function areaJsonLd({
  page,
  description,
  path,
}: {
  page: AreaPage;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${siteUrl}${path}#business`,
    name: `${business.name} — ${page.name}`,
    url: `${siteUrl}${path}`,
    telephone,
    email: business.email,
    parentOrganization: { "@id": `${siteUrl}/#business` },
    description,
    areaServed: {
      "@type": page.kind === "region" ? "AdministrativeArea" : "City",
      name: page.name,
      containedInPlace:
        page.kind === "suburb"
          ? { "@type": "AdministrativeArea", name: page.area.region }
          : undefined,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "17:00",
    },
  };
}
