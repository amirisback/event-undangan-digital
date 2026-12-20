import type { MetadataRoute } from "next";
import { seoConfig } from "@/lib/seo";

const staticRoutes = ["", "/rsvp", "/tiket/TKK-2027-DEMO"];

export default function sitemap(): MetadataRoute.Sitemap {
  return staticRoutes.map((route) => ({
    url: `${seoConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : route === "/rsvp" ? 0.9 : 0.7,
  }));
}
