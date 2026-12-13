import type { MetadataRoute } from "next";
import { safeSiteUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${safeSiteUrl()}/sitemap.xml`,
  };
}
