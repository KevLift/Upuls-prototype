import type { MetadataRoute } from "next";
import { navigation } from "@/content/site";
import { siteOrigin } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  return navigation.map(item => ({ url: `${siteOrigin}${item.href}`, changeFrequency: "monthly", priority: item.href === "/" ? 1 : 0.8 }));
}
