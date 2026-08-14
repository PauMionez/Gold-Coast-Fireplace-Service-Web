import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Required by `output: "export"` — see the matching note in app/sitemap.ts.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
