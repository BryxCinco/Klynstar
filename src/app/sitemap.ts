import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";

/** One-page site: a single URL. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteConfig.url, changeFrequency: "monthly", priority: 1 }];
}
