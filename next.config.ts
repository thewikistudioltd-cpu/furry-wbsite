import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Server deployment so /api/commission can email through Resend.
   * The API key stays in the server environment and never reaches the browser.
   */
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
