import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * cPanel (Apache) has no Node.js runtime to serve a normal Next.js build,
   * so `npm run build` emits a plain static `out/` folder instead — the
   * contents of that folder get uploaded to `public_html`. Safe here because
   * the site has no API routes, no middleware, and the contact form is a
   * `mailto:` link, so nothing on this site needs a server.
   */
  output: "export",

  // next/image's optimizer needs a server — required alongside output:"export".
  // Images are served as their original file; the AVIF/WebP negotiation and
  // per-request quality/width variants this project used before only apply
  // when Next itself is running the optimizer, so they're dropped here.
  images: { unoptimized: true },

  // Emits /about/index.html rather than /about.html, so Apache serves it at
  // /about/ — matching the old WordPress site's URL structure, and matching
  // the sister Brisbane site's export.
  trailingSlash: true,
};

export default nextConfig;
