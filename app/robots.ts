import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

/**
 * Utility pages (/start, /queue, /terms, /brandbook) carry their own noindex
 * tag. They are not disallowed here: a blocked crawler never sees noindex, so
 * a linked URL can still show up as a bare result. Host is omitted because
 * Google does not use it.
 */
/** Required by `output: "export"`: the file is written once, at build time. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = site.url.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
