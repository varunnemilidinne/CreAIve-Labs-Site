import { MetadataRoute } from "next"
import { caseStudiesData, servicesData } from "@/lib/content"

const BASE = "https://www.creaivelabs.com"

// Only pages that exist: the fixed pages plus every service and case study in lib/content.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString()
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/case-studies`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/security`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    ...servicesData.map((s) => ({ url: `${BASE}/services/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...caseStudiesData.map((c) => ({ url: `${BASE}/case-studies/${c.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
  ]
}
