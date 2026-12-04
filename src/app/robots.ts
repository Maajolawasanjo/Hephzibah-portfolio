import type { MetadataRoute } from "next";
import { getHomepageSeoState } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const { indexable, url } = getHomepageSeoState();

  if (!indexable || !url) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/showcase/references/"] },
    sitemap: new URL("/sitemap.xml", url).toString(),
    host: url.origin,
  };
}
