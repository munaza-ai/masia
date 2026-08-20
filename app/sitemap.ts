import type { MetadataRoute } from "next";

import { destinations } from "@/lib/mock-data/destinations";
import { deals } from "@/lib/mock-data/deals";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/search/flights`, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/search/hotels`, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/search/cars`, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/search/bus`, changeFrequency: "daily", priority: 0.6 },
    { url: `${SITE_URL}/search/activities`, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/destinations`, changeFrequency: "weekly", priority: 0.8 },
  ];

  const destinationRoutes: MetadataRoute.Sitemap = destinations.map((d) => ({
    url: `${SITE_URL}/destinations/${d.slug}`,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const dealRoutes: MetadataRoute.Sitemap = deals.map((d) => ({
    url: `${SITE_URL}/deals/${d.id}`,
    changeFrequency: "daily",
    priority: 0.6,
  }));

  return [...staticRoutes, ...destinationRoutes, ...dealRoutes];
}
