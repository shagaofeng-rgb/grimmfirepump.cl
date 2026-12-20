import type { MetadataRoute } from "next";
import { getPublicSitemapEntries } from "@/lib/sitemap-entries";

export const dynamic = "force-static";
export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return getPublicSitemapEntries();
}
