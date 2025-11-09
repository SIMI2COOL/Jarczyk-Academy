import type { MetadataRoute } from "next";

export const dynamic = "force-static";
export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://jarczyk-academy.pl";
  return [
    { url: `${base}/`, priority: 1.0, changeFrequency: "monthly" },
    { url: `${base}/o-nas`, priority: 0.8, changeFrequency: "yearly" },
    { url: `${base}/kursy`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${base}/cennik`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/kontakt`, priority: 0.8, changeFrequency: "yearly" },
  ];
}


