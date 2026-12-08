import type { MetadataRoute } from "next";
import { getPublishedCaseStudies } from "@/content/projects";
import { getHomepageSeoState, getSeoPublicationState } from "@/lib/seo";

/** Dedicated editorial pages; unapproved case studies remain excluded. */
export default function sitemap(): MetadataRoute.Sitemap {
  const { indexable, url } = getHomepageSeoState();
  const projectsApproved = getSeoPublicationState().indexable;
  if (!indexable || !url) return [];

  const routes = ["", "/about", "/projects", "/expertise", "/experience", "/education", "/services", "/contact"];
  return [
    ...routes.map((route) => ({
      url: url.origin + (route || "/"),
      changeFrequency: "monthly" as const,
      priority: route ? 0.7 : 1,
    })),
    ...(projectsApproved ? getPublishedCaseStudies() : []).map((project) => ({
      url: url.origin + "/work/" + project.slug,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}