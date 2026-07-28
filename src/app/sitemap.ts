import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { products } from "@/content/products";
import { posts } from "@/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: [string, number, MetadataRoute.Sitemap[0]["changeFrequency"]][] =
    [
      ["/", 1, "weekly"],
      ["/products", 0.9, "monthly"],
      ["/mat-builder", 0.9, "monthly"],
      ["/mat-builder/studio", 0.8, "monthly"],
      ["/services", 0.9, "monthly"],
      ["/services/consultancy", 0.8, "monthly"],
      ["/projects", 0.8, "monthly"],
      ["/about", 0.7, "yearly"],
      ["/suppliers", 0.7, "monthly"],
      ["/downloads", 0.7, "monthly"],
      ["/blog", 0.7, "weekly"],
      ["/contact", 0.8, "yearly"],
      ["/quote", 0.9, "yearly"],
      ["/privacy", 0.2, "yearly"],
      ["/terms", 0.2, "yearly"],
    ];

  return [
    ...staticRoutes.map(([path, priority, changeFrequency]) => ({
      url: `${site.url}${path === "/" ? "" : path}`,
      lastModified: now,
      changeFrequency,
      priority,
    })),
    ...products.map((p) => ({
      url: `${site.url}/products/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
