import type { MetadataRoute } from "next";
import { projects, siteUrl } from "./config/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/privacy", "/terms"].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
  const caseStudies = projects.map((p) => ({
    url: `${siteUrl}/case-studies/${p.slug}`,
  }));
  return [...pages, ...caseStudies];
}
