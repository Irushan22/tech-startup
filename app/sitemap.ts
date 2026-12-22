import type { MetadataRoute } from "next";
import { projects, siteUrl } from "./config/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = ["", "/privacy", "/terms"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified,
  }));
  const caseStudies = projects.map((p) => ({
    url: `${siteUrl}/case-studies/${p.slug}`,
    lastModified,
  }));
  return [...pages, ...caseStudies];
}
