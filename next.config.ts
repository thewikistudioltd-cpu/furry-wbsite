import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Server deployment so /api/commission can email through Resend.
   * The API key stays in the server environment and never reaches the browser.
   */
  images: { unoptimized: true },
  trailingSlash: true,
  async redirects() {
    return [
      {
        // Social posts (Pinterest pins since 1 Dec 2026, Bluesky draft) link
        // to this longer slug; the real page is /furry-ref-sheet-commission.
        source: "/furry-reference-sheet-commission",
        destination: "/furry-ref-sheet-commission/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
