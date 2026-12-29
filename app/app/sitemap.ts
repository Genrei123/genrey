import { MetadataRoute } from "next";
import { sanityFetch } from "@/sanity/lib/live";
import { sitemapData } from "@/sanity/lib/queries";
import { headers } from "next/headers";
import { localPosts, localPostSlugs } from "@/lib/posts";

/**
 * This file creates a sitemap (sitemap.xml) for the application. Learn more about sitemaps in Next.js here: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 * Be sure to update the `changeFrequency` and `priority` values to match your application's content.
 */

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const allPostsAndPages = await sanityFetch({
    query: sitemapData,
  });
  const headersList = await headers();
  const sitemap: MetadataRoute.Sitemap = [];
  const host = headersList.get("host") || "localhost:3000";
  const protocol =
    host.startsWith("localhost") || host.startsWith("127.0.0.1")
      ? "http"
      : "https";
  const domain = `${protocol}://${host}`;
  sitemap.push({
    url: domain as string,
    lastModified: new Date(),
    priority: 1,
    changeFrequency: "monthly",
  });
  sitemap.push({
    url: `${domain}/2026`,
    lastModified: new Date("2026-12-29"),
    priority: 0.8,
    changeFrequency: "yearly",
  });
  for (const post of localPosts) {
    sitemap.push({
      url: `${domain}/posts/${post.slug}`,
      lastModified: new Date(post.date),
      priority: 0.6,
      changeFrequency: "monthly",
    });
  }

  if (allPostsAndPages != null && allPostsAndPages.data.length != 0) {
    let priority: number;
    let changeFrequency:
      | "monthly"
      | "always"
      | "hourly"
      | "daily"
      | "weekly"
      | "yearly"
      | "never"
      | undefined;
    let url: string;

    for (const p of allPostsAndPages.data) {
      if (
        !p.slug ||
        p.slug.startsWith("sample-work") ||
        (p._type === "post" && localPostSlugs.has(p.slug))
      )
        continue;
      switch (p._type) {
        case "page":
          priority = 0.8;
          changeFrequency = "monthly";
          url = `${domain}/${p.slug}`;
          break;
        case "post":
          priority = 0.5;
          changeFrequency = "never";
          url = `${domain}/posts/${p.slug}`;
          break;
        case "project":
          priority = 0.7;
          changeFrequency = "never";
          url = `${domain}/projects/${p.slug}`;
          break;
      }
      sitemap.push({
        lastModified: p._updatedAt || new Date(),
        priority,
        changeFrequency,
        url,
      });
    }
  }

  return sitemap;
}
