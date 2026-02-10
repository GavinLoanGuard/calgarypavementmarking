import { MetadataRoute } from "next";
import { siteConfig, services, locations } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  // Static pages
  const staticPages = [
    { url: baseUrl, priority: 1.0 },
    { url: `${baseUrl}/services`, priority: 0.9 },
    { url: `${baseUrl}/pricing`, priority: 0.9 },
    { url: `${baseUrl}/industries`, priority: 0.8 },
    { url: `${baseUrl}/gallery`, priority: 0.7 },
    { url: `${baseUrl}/about`, priority: 0.7 },
    { url: `${baseUrl}/contact`, priority: 0.9 },
  ];

  // Service pages
  const servicePages = services.map((service) => ({
    url: `${baseUrl}/services/${service.id}`,
    priority: 0.8,
  }));

  // Location pages
  const locationPages = locations.map((location) => ({
    url: `${baseUrl}/${location.id}`,
    priority: 0.8,
  }));

  const allPages = [...staticPages, ...servicePages, ...locationPages];

  return allPages.map((page) => ({
    url: page.url,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: page.priority,
  }));
}
