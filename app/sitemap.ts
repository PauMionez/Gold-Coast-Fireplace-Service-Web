import type { MetadataRoute } from "next";
import { areaPages, siteUrl } from "@/lib/site";

// Required by `output: "export"` — without it, Next treats this route as
// dynamic (it can't prove there's no per-request logic) and the static export
// build fails outright rather than silently producing a server-only route.
export const dynamic = "force-static";

/**
 * Every URL on the site: the handful of static pages plus one entry per
 * region and per suburb from `areaPages` (~200-odd). If a page is ever added
 * without a matching entry appearing here, it can still be crawled via
 * internal links, but won't get the priority/changeFrequency hints below.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Every URL ends in a trailing slash — the site is built with
  // `trailingSlash: true` (see next.config.ts), so `/about` and `/about/` are
  // two different files on the exported static server, and only the second
  // one exists.
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/about/`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/services/chimney-cleaning/`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services/fireplace-installation/`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/service-areas/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/faq/`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/contact/`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];

  const areaEntries: MetadataRoute.Sitemap = areaPages.map((page) => ({
    url: `${siteUrl}/service-areas/${page.slug}/`,
    lastModified: now,
    changeFrequency: "monthly",
    // Regions are the hub pages that link to every suburb beneath them, so
    // they rank a little higher than an individual suburb page.
    priority: page.kind === "region" ? 0.7 : 0.6,
  }));

  return [...staticPages, ...areaEntries];
}
