import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { STORIES } from "@/lib/stories";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/stories", ...STORIES.map(s => `/stories/${s.slug}`)].map(path => ({ url: SITE_URL + path }));
}
