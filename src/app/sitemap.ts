import type { MetadataRoute } from "next";
import { categories, seedProducts } from "@/data/products";
import { siteUrl } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${base}/catalogo`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    ...categories.map((c) => ({ url: `${base}/catalogo?categoria=${encodeURIComponent(c)}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.7 })),
    ...seedProducts.map((p) => ({ url: `${base}/producto/${p.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 })),
    { url: `${base}/privacidad`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/datos`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
