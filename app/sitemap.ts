import type { MetadataRoute } from "next";

import { blogPath, blogPosts } from "@/lib/blog";
import { landingPages } from "@/lib/landing-pages";
import { routes, siteConfig } from "@/lib/site";

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

/**
 * Date each page's content last changed (YYYY-MM-DD). Update the entry whenever you edit a page,
 * so Google can trust these dates and recrawl changed pages sooner.
 */
const staticPages: Array<{ path: string; updatedAt: string; changeFrequency: ChangeFrequency; priority: number }> = [
  { path: routes.home, updatedAt: "2026-12-22", changeFrequency: "weekly", priority: 1 },
  { path: routes.services, updatedAt: "2026-12-22", changeFrequency: "weekly", priority: 0.92 },
  { path: routes.servicesWeb, updatedAt: "2026-12-13", changeFrequency: "monthly", priority: 0.85 },
  { path: routes.servicesAutomation, updatedAt: "2026-12-13", changeFrequency: "monthly", priority: 0.85 },
  { path: routes.ahmedabad, updatedAt: "2026-12-22", changeFrequency: "monthly", priority: 0.88 },
  { path: routes.costCalculator, updatedAt: "2026-12-13", changeFrequency: "monthly", priority: 0.85 },
  { path: routes.about, updatedAt: "2026-12-13", changeFrequency: "monthly", priority: 0.8 },
  { path: routes.contact, updatedAt: "2026-12-13", changeFrequency: "monthly", priority: 0.8 },
  { path: routes.agileMindset, updatedAt: "2026-12-13", changeFrequency: "monthly", priority: 0.75 },
  { path: routes.careers, updatedAt: "2026-12-13", changeFrequency: "monthly", priority: 0.7 },
  { path: routes.privacy, updatedAt: "2026-12-13", changeFrequency: "yearly", priority: 0.3 },
  { path: routes.terms, updatedAt: "2026-12-13", changeFrequency: "yearly", priority: 0.3 },
];

/** Content of the topical service pages in lib/landing-pages.ts last changed on this date. */
const landingPagesUpdatedAt = "2026-12-22";

/** The blog index page itself last changed on this date; new posts also count as a change. */
const blogIndexUpdatedAt = "2026-11-06";

function toDate(day: string) {
  return new Date(`${day}T00:00:00.000Z`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = blogPosts.reduce((latest, post) => (post.updatedAt > latest ? post.updatedAt : latest), blogIndexUpdatedAt);

  return [
    ...staticPages.map((page) => ({
      url: page.path === routes.home ? siteConfig.url : `${siteConfig.url}${page.path}`,
      lastModified: toDate(page.updatedAt),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...landingPages.map((page) => ({
      url: `${siteConfig.url}/services/${page.slug}`,
      lastModified: toDate(landingPagesUpdatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.84,
    })),
    { url: `${siteConfig.url}${routes.blog}`, lastModified: toDate(latestPost), changeFrequency: "weekly", priority: 0.7 },
    ...blogPosts.map((post) => ({
      url: `${siteConfig.url}${blogPath(post.slug)}`,
      lastModified: toDate(post.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
