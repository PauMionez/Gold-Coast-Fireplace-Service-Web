import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /*
     * AVIF first, WebP as the fallback. The optimiser picks whichever the
     * requesting browser accepts, so visitors get the smallest encoding their
     * browser can decode rather than the raw JPEG in /public.
     */
    formats: ["image/avif", "image/webp"],
    /*
     * Next 16 requires qualities to be allowlisted. 75 is the default used by
     * foreground photos; 50 is for the page hero backgrounds, which sit under
     * an 85% navy wash where the extra detail is invisible but the bytes are
     * not — a full-bleed background requests the widest candidate available.
     */
    qualities: [50, 75],
  },
};

export default nextConfig;
